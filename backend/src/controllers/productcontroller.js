
const { getPool, sql } = require('../db');

//GET data form SQL Table
exports.list = async(req, res) =>  {
    try{
       const pool = await getPool();
       const result = await pool.request().query('SELECT ProductID, Name, Description, Price, Stock FROM Products ORDER BY ProductID Asc');
       res.json(result.recordset)    
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Database error' });
    }
}

//Add Product

exports.create = async (req, res) => {
  const { name, description, price, stock } = req.body;
  console.log(req.body)
  try {
    const pool = await getPool();
    await pool.request()
      .input('Name', sql.VarChar(100), name)
      .input('Price', sql.Decimal(10, 2), price)
      .input('Description', sql.NVarChar, description)
      .input('Stock', sql.Int, stock)
      .query('INSERT INTO Products (Name, Description, Price, Stock) VALUES (@Name, @Description, @Price, @Stock)');
       res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Insert failed' });
  }
};


//Update product 
exports.update = async (req, res) => {
  const { id } = req.params; // Get id from URL parameter
  const { name, description, price, stock } = req.body;
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('Id', sql.Int, id)
      .input('Name', sql.VarChar(100), name)
      .input('Description', sql.NVarChar, description)
      .input('Price', sql.Decimal(10, 2), price)
      .input('Stock', sql.Int, stock)
      .query('UPDATE Products SET Name = @Name, Description = @Description, Price = @Price, Stock = @Stock WHERE Id = @Id');
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Update failed' });
  }
};

// DELETE a product
exports.delete = async (req, res) => {
  const { id } = req.params; // Get id from URL parameter
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('ProductID', sql.Int, id)
      .query('DELETE FROM Products WHERE ProductID = @ProductID');
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Delete failed' });
  }
};
