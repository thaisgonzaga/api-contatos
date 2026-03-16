const express = require('express');

const contactRoutes = require('./routes/contactRoutes');

const logMiddleware = require('./middleware/logMiddleware');

const app = express();

app.use(express.json());

app.use(logMiddleware);

app.use('/contacts', contactRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'API funcionando 🚀' });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        error: err.message || 'Erro interno do servidor'
    });
});

module.exports = app;