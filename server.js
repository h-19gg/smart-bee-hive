const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const db = new sqlite3.Database('./hive_db.sqlite');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;
  db.run(`INSERT INTO users (username,email,password) VALUES (?,?,?)`,
    [username,email,password],
    function(err){
      if(err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    });
});

app.post('/api/hives', (req,res) => {
  const { user_id, name, location } = req.body;
  db.run(`INSERT INTO hives (user_id,name,location) VALUES (?,?,?)`,
    [user_id,name,location],
    function(err){
      if(err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    });
});

app.get('/api/hives/:user_id', (req,res)=>{
  db.all(`SELECT * FROM hives WHERE user_id=?`, [req.params.user_id], (err,rows)=>{
    if(err) return res.status(500).json({error:err.message});
    res.json(rows);
  });
});

app.post('/api/readings', (req,res)=>{
  const { hive_id, temperature, humidity, sound_level, weight } = req.body;
  db.run(`INSERT INTO readings (hive_id,temperature,humidity,sound_level,weight) VALUES (?,?,?,?,?)`,
    [hive_id,temperature,humidity,sound_level,weight],
    function(err){
      if(err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    });
});

app.get('/api/readings/:hive_id', (req,res)=>{
  db.get(`SELECT * FROM readings WHERE hive_id=? ORDER BY created_at DESC LIMIT 1`, [req.params.hive_id], (err,row)=>{
    if(err) return res.status(500).json({error:err.message});
    res.json(row);
  });
});

app.listen(3000,()=>console.log('Server running on http://localhost:3000'));