const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

async function getPool(){
  const pool = await mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'snake_game',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  return pool;
}

// Initialize DB: create table if not exists
async function initDB(){
  const pool = await getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS scores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) DEFAULT 'Anonymous',
      score INT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);
  await pool.end();
}

initDB().catch(err => console.error('DB init error:', err));

// Routes
app.get('/api/health', (req, res) => res.json({status: 'ok'}));

// get top scores
app.get('/api/scores', async (req, res) => {
  try{
    const pool = await getPool();
    const [rows] = await pool.query('SELECT id, name, score, created_at FROM scores ORDER BY score DESC, created_at ASC LIMIT 50');
    await pool.end();
    res.json(rows);
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

// post a score
app.post('/api/scores', async (req, res) => {
  const { name = 'Anonymous', score } = req.body;
  if(typeof score !== 'number') return res.status(400).json({error: 'score must be a number'});

  try{
    const pool = await getPool();
    const [result] = await pool.query('INSERT INTO scores (name, score) VALUES (?, ?)', [name, score]);
    await pool.end();
    res.json({id: result.insertId, name, score});
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});