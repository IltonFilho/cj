README de Apresentação (respostas prontas)
==========================================

Projeto: Gestão de Horários e Compromissos de Professores
Tecnologias: JavaScript (Node.js + Express), MySQL, JWT, Bootstrap

1) Sistema publicado na Web
- Backend: Node.js + Express (pode ser hospedado no Render)
- Frontend: pasta /public (pode ser hospedada na Locaweb se desejar)
- URLs de exemplo: https://seu-front.locaweb.com.br/  e https://seu-backend.onrender.com/

2) Cadastro 1 (Usuários)
- Endpoints: POST /api/usuarios/register, POST /api/usuarios/login, GET /api/usuarios
- Funcionalidades: incluir, excluir, editar, listar (rotas implementadas)
- Segurança: bcrypt para hash de senha; JWT para autenticação; rotas protegidas por middleware.

3) Perguntas sobre cadastro 1 (exemplos)
- Onde as senhas são armazenadas? -> campo senha_hash com bcrypt.hash().
- Como o login valida? -> bcrypt.compare() e jwt.sign().

4) Cadastro 2 (Professores)
- Campos: nome, email, departamento, telefone.
- Endpoints: /api/professores (CRUD).

5) Cadastro 3 (Compromissos)
- Campos: professor_id, usuario_id, data_hora_inicio, data_hora_fim, tipo, titulo, descricao.
- Implementação: verificação de conflito (overlap) antes de inserir/alterar.

6) Login
- Front tem formulário de login e cadastro, e salva token no localStorage.
- Botão "Registrar" disponível no front.

7) Entrega e diferencial
- Entrega: 06/11 (prazo) — projeto pronto para deploy.
- Diferenciais: verificação de conflito de horários, UI responsiva, fácil extensão para export/relatórios.

Trechos de código sugeridos para apresentação:
- routes/usuarios.js -> register/login (mostrar bcrypt e jwt)
- routes/compromissos.js -> lógica de conflito
- public/index.html -> helper que injeta token no header das requisições

