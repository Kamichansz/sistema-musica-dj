const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());


app.use(express.static(path.join(__dirname, 'public')));


const usuarios = []; 


app.post('/register', (req, res) => {
    const { email, senha } = req.body;
    const usuario = { email, senha };
    usuarios.push(usuario);
    res.status(201).send('Usuário registrado com sucesso!');
});


app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    
    if (usuario) {
        
        const token = jwt.sign({ email }, 'segredoJWT', { expiresIn: '1h' });
        return res.json({ token });
    }
    res.status(401).send('Credenciais inválidas.');
});


const autenticarJWT = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(403).send('Token não fornecido.');
    
    try {
        const dados = jwt.verify(token, 'segredoJWT');
        req.user = dados;
        next();
    } catch {
        res.status(403).send('Token inválido.');
    }
};


app.get('/musicas', autenticarJWT, (req, res) => {
    res.json([
        { id: 1, titulo: 'Música A', artista: 'DJ A' },
        { id: 2, titulo: 'Música B', artista: 'DJ B' },
    ]);
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});