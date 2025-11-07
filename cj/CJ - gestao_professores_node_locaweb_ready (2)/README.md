# Gestão de Horários - Professores (Node.js + Express + MySQL)

Instalação local:
1. Copie `.env.example` para `.env` e preencha credenciais do MySQL.
2. Importe o banco: `mysql -u root -p < sql/banco.sql`
3. Instale dependências: `npm install`
4. Inicie: `npm start`
5. Acesse: `http://localhost:3000/`

Arquivos principais:
- server.js (entrada)
- routes/usuarios.js, routes/professores.js, routes/compromissos.js
- public/ (front-end)
- sql/banco.sql (script para criar DB e dados de exemplo)

