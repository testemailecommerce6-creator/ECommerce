const sql = require('mssql');
require('dotenv').config();
const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    server: process.env.DB_SERVER,
    port: Number(process.env.DB_PORT || 1433),
    database: process.env.DB_NAME,
    options: {
      encrypt: process.env.DB_ENCRYPT !== 'false',
      trustServerCertificate: process.env.DB_TRUST_CERT === 'true',
    },
    pool: {
      max: 10, 
      min: 0,
      idleTimeoutMillis: 30000,
    },
  };

  let pool;
  async function getPool() {
      if(pool)
        return pool;
     pool = await sql.connect(config);
     return pool;
  }

  module.exports = {sql, getPool};