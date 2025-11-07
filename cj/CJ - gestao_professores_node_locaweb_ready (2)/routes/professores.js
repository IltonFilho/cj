const express = require('express');
const router = express.Router();
const db = require('../models/db');

const auth = (req,res,next)=>{
  const h = req.headers.authorization;
  if(!h) return res.status(401).json({error:'Sem token'});
  try{
    req.user = require('jsonwebtoken').verify(h.split(' ')[1], process.env.JWT_SECRET || 'trocasenha_secreta');
    next();
  }catch(e){ return res.status(401).json({error:'Token inválido'}); }
};

// CRUD professores
router.get('/', auth, async (req,res)=>{
  try{
    const [rows] = await db.query('SELECT * FROM professores ORDER BY nome');
    res.json(rows);
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.post('/', auth, async (req,res)=>{
  try{
    const {nome,email,departamento,telefone} = req.body;
    const [result] = await db.query('INSERT INTO professores (nome,email,departamento,telefone) VALUES (?,?,?,?)',[nome,email,departamento,telefone]);
    res.json({id: result.insertId});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.put('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    const {nome,email,departamento,telefone} = req.body;
    await db.query('UPDATE professores SET nome=?,email=?,departamento=?,telefone=? WHERE id=?',[nome,email,departamento,telefone,id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

router.delete('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    await db.query('DELETE FROM professores WHERE id=?',[id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

module.exports = router;
