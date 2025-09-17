const express = require('express')
const cors = require('cors');
require('dotenv').config();

const productsRouter = require('./routes/products');
const authRouter =  require('./routes/authRoutes');
const app = express();
app.use(cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ API running on http://localhost:${PORT}`));