require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const usuarios = require('./routes/usuarios');
const professores = require('./routes/professores');
const compromissos = require('./routes/compromissos');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/usuarios', usuarios);
app.use('/api/professores', professores);
app.use('/api/compromissos', compromissos);

app.use('/', express.static('public'));

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log('Server running on port', port));
