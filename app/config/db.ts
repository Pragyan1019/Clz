import mysql, { PoolOptions } from 'mysql2/promise';
import dotenv from 'dotenv'

dotenv.config();

const dbConfig: PoolOptions={
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit:10,
    waitForConnections: true
}

const pool = mysql.createPool(dbConfig);

export default pool;