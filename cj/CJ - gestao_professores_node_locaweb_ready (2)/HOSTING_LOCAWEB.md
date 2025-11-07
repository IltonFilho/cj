Deploy na Locaweb (passo-a-passo simples)
=========================================

Observação: Planos compartilhados da Locaweb geralmente NÃO suportam Node.js. Opções:
A) Se seu plano suporta Node.js (Cloud/VPS) — siga abaixo.
B) Se não suportar, publique o BACKEND em Render/Railway e suba apenas /public na Locaweb.

A) Se o plano suporta Node.js (Cloud/VPS)
1. Faça upload do projeto para servidor (via SFTP/SSH) ou clone do Git.
2. Acesse via SSH e rode:
   - npm install
   - exportar variáveis de ambiente (ou criar .env)
   - npm start (ou usar PM2: npm install -g pm2; pm2 start server.js)
3. Configure o reverse proxy (se necessário) no painel da Locaweb apontando a porta para o domínio.
4. Configure o banco MySQL no painel Locaweb e atualize .env com DB_HOST, DB_USER, DB_PASS, DB_NAME.
5. Importe sql/banco.sql via phpMyAdmin.

B) Se o plano NÃO suporta Node.js (recomendado)
1. Deploy do BACKEND (Node.js) no Render:
   - Criar conta em https://render.com (gratuito)
   - New -> Web Service -> conectar repositório (ou manual deploy)
   - Build Command: npm install
   - Start Command: npm start
   - Configure variáveis de ambiente (DB_HOST, DB_USER, DB_PASS, DB_NAME, JWT_SECRET)
   - Deploy e anote a URL do backend (ex: https://meu-backend.onrender.com)
2. No painel Locaweb, vá ao Gerenciador de Arquivos e abra public_html.
3. Envie a pasta /public (conteúdo estático) para public_html.
4. No arquivo public/index.html altere chamadas para API:
   - substituir '/api/...' por 'https://SEU_BACKEND.onrender.com/api/...'
5. Ajuste o banco: use MySQL hospedado (Railway DB, PlanetScale) ou o MySQL da Locaweb; importe sql/banco.sql.

Testes:
- Abra a URL do site (ex: https://seusite.com.br) e teste login/registro.
- Verifique logs no Render ou host Locaweb em caso de erro.

