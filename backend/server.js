 const express = require('express');
const cors = require('cors');
const supabase = require('./db');
 
// ── MIDDLEWARES ──────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
 
 

app.get('/contenido', async (req, res) => {
  const { data, error } = await supabase
    .from('contenido')
    .select('*')
    .order('creado_en', { ascending: false });

  console.log('data:', data);   // ← agregar
  console.log('error:', error); // ← agregar

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});
 

app.get('/contenido/:id', async (req, res) => {
  const { id } = req.params;
 
  const { data, error } = await supabase
    .from('contenido')
    .select('*')
    .eq('id', id)   
    .single();      
 
  if (error) return res.status(404).json({ error: 'Registro no encontrado' });
  res.json(data);
});
 
 

app.post('/contenido', async (req, res) => {
  const { titulo, tipo, genero, estado, puntuacion, notas } = req.body;
 
  if (!titulo || !tipo) {
    return res.status(400).json({ error: 'El título y el tipo son obligatorios' });
  }
 
  const { data, error } = await supabase
    .from('contenido')
    .insert([{ titulo, tipo, genero, estado: estado || 'pendiente', puntuacion: puntuacion || null, notas }])
    .select()       
    .single();
 
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ mensaje: 'Registro creado correctamente', id: data.id });
});
 
 

app.put('/contenido/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, tipo, genero, estado, puntuacion, notas } = req.body;
 
  if (!titulo || !tipo) {
    return res.status(400).json({ error: 'El título y el tipo son obligatorios' });
  }
 
  const { error } = await supabase
    .from('contenido')
    .update({ titulo, tipo, genero, estado, puntuacion: puntuacion || null, notas })
    .eq('id', id);  
 
  if (error) return res.status(500).json({ error: error.message });
  res.json({ mensaje: 'Registro actualizado correctamente' });
});
 
 

app.delete('/contenido/:id', async (req, res) => {
  const { id } = req.params;
 
  const { error } = await supabase
    .from('contenido')
    .delete()
    .eq('id', id); 
 
  if (error) return res.status(500).json({ error: error.message });
  res.json({ mensaje: 'Registro eliminado correctamente' });
});
 
 
// ── INICIAR SERVIDOR ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});