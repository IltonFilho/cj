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

// list compromissos with joins
router.get('/', auth, async (req,res)=>{
  try{
    const [rows] = await db.query(
      `SELECT c.*, p.nome as professor_nome, u.nome as usuario_nome
       FROM compromissos c
       JOIN professores p ON p.id = c.professor_id
       JOIN usuarios u ON u.id = c.usuario_id
       ORDER BY c.data_hora_inicio DESC`
    );
    res.json(rows);
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// create compromisso with overlap check
router.post('/', auth, async (req,res)=>{
  try{
    const {professor_id, data_hora_inicio, data_hora_fim, tipo, titulo, descricao} = req.body;
    const [conflict] = await db.query(
      `SELECT COUNT(*) AS c FROM compromissos WHERE professor_id = ? AND (data_hora_inicio < ? AND data_hora_fim > ?)`,
      [professor_id, data_hora_fim, data_hora_inicio]
    );
    if(conflict[0].c > 0) return res.status(400).json({error:'Conflito de horário para esse professor'});
    const [result] = await db.query(
      `INSERT INTO compromissos (professor_id,usuario_id,data_hora_inicio,data_hora_fim,tipo,titulo,descricao) VALUES (?,?,?,?,?,?,?)`,
      [professor_id, req.user.id, data_hora_inicio, data_hora_fim, tipo, titulo, descricao]
    );
    res.json({id: result.insertId});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// edit compromisso
router.put('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    const {professor_id, data_hora_inicio, data_hora_fim, tipo, titulo, descricao} = req.body;
    const [conflict] = await db.query(
      `SELECT COUNT(*) AS c FROM compromissos WHERE professor_id = ? AND id <> ? AND (data_hora_inicio < ? AND data_hora_fim > ?)`,
      [professor_id, id, data_hora_fim, data_hora_inicio]
    );
    if(conflict[0].c > 0) return res.status(400).json({error:'Conflito de horário para esse professor'});
    await db.query('UPDATE compromissos SET professor_id=?,data_hora_inicio=?,data_hora_fim=?,tipo=?,titulo=?,descricao=? WHERE id=?',
                  [professor_id, data_hora_inicio, data_hora_fim, tipo, titulo, descricao, id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

// delete
router.delete('/:id', auth, async (req,res)=>{
  try{
    const id = req.params.id;
    await db.query('DELETE FROM compromissos WHERE id=?',[id]);
    res.json({ok:true});
  }catch(e){ console.error(e); res.status(500).json({error:'Erro no servidor'}); }
});

module.exports = router;
