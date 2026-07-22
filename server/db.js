import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'YourStrongPassword!',
  server: process.env.DB_SERVER || 'localhost', 
  port: parseInt(process.env.DB_PORT) || 1433,
  database: process.env.DB_DATABASE || 'Hethongquanlylichhop',
  options: {
    encrypt: false, // For local dev
    trustServerCertificate: true // Change to true for local dev / self-signed certs
  }
};

let pool;

export async function connectDB() {
  if (pool) return pool;
  try {
    pool = await sql.connect(config);
    console.log('Connected to SQL Server successfully');
    return pool;
  } catch (err) {
    console.error('Database connection failed! Bad Config: ', err);
    throw err;
  }
}
