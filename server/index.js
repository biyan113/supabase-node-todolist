require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('WARNING: SUPABASE_URL or SUPABASE_KEY is missing in .env file.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Routes

// GET /api/todos - Fetch all todos
app.get('/api/todos', async (req, res) => {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data);
});

// POST /api/todos - Create a new todo
app.post('/api/todos', async (req, res) => {
  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  const { data, error } = await supabase
    .from('todos')
    .insert([{ text, is_completed: false }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(201).json(data[0]);
});

// PATCH /api/todos/:id - Update a todo
app.patch('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { is_completed, text } = req.body;

  const updates = {};
  if (is_completed !== undefined) updates.is_completed = is_completed;
  if (text !== undefined) updates.text = text;

  const { data, error } = await supabase
    .from('todos')
    .update(updates)
    .eq('id', id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data[0]);
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id', async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(204).send();
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
