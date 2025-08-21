import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pkg from 'pg';
dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Projects
app.get('/api/projects', async (req, res) => {
  try {
    const q = await pool.query('SELECT * FROM projects ORDER BY id DESC');
    res.json(q.rows);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

app.post('/api/projects', async (req, res) => {
  try {
    const { name, description } = req.body;
    const q = await pool.query('INSERT INTO projects (name, description) VALUES ($1,$2) RETURNING *', [name, description]);
    res.json(q.rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

// Risks
app.get('/api/risks', async (req, res) => {
  try {
    const q = await pool.query('SELECT * FROM risks ORDER BY id DESC');
    res.json(q.rows);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

app.post('/api/risks', async (req, res) => {
  try {
    const { title, description, probability, impact, response, projectId } = req.body;
    const q = await pool.query('INSERT INTO risks (title, description, probability, impact, response, project_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *', [title, description, probability, impact, response, projectId]);
    res.json(q.rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

// WBS
app.get('/api/wbs', async (req, res) => {
  try {
    const q = await pool.query('SELECT * FROM wbs ORDER BY id DESC');
    res.json(q.rows);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

app.post('/api/wbs', async (req, res) => {
  try {
    const { name, parentId, estimate, projectId } = req.body;
    const q = await pool.query('INSERT INTO wbs (name, parent_id, estimate, project_id) VALUES ($1,$2,$3,$4) RETURNING *', [name, parentId, estimate, projectId]);
    res.json(q.rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server listening on port', PORT));