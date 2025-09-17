const bcrypt = require('bcrypt');
const { sql } = require('../../db');
const nodemailer = require('nodemailer');

// Email setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Signup logic
exports.signup = async (req, res) => {
  const { username, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = Math.random().toString(36).substring(2, 15);

  try {
    await sql.query`
      INSERT INTO Users (Username, Email, PasswordHash, VerificationToken)
      VALUES (${username}, ${email}, ${hashedPassword}, ${verificationToken})
    `;

    await transporter.sendMail({
      to: email,
      subject: 'Verify your email',
      html: `<p>Click the link to verify your email:</p>
             <a href="http://localhost:5000/verify?token=${verificationToken}">Verify your email</a>`
    });

    res.status(201).json({ message: 'User registered. Verification email sent.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Email Verification
exports.verify = async (req, res) => {
  const { token } = req.query;
  console.log("token", token);         

  try {
    const result = await sql.query`
      SELECT * FROM Users WHERE VerificationToken = ${token}
    `;
    const user = result.recordset[0];
    console.log(JSON.stringify(user))
    if (!user) return res.status(400).send('Invalid token.');

    await sql.query`
      UPDATE Users SET IsEmailVerified = 1, VerificationToken = NULL WHERE UserID = ${user.UserID}
    `;

    res.send('Email verified successfully.');
  } catch (err) {
    res.status(500).send('Server error.');
  }
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await sql.query`
      SELECT * FROM Users WHERE Email = ${email}
    `;
    const user = result.recordset[0];

    if (!user || !(await bcrypt.compare(password, user.PasswordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!user.IsEmailVerified) {
      return res.status(403).json({ error: 'Email not verified' });
    }

    // Store user info in session
    req.session.user = {
      id: user.UserID,
      role: user.Role,
      email: user.Email
    };

    res.json({ message: 'Login successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Logout
exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ error: 'Logout failed' });
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out successfully' });
  });
};
