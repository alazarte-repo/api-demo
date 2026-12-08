const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/') {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'API Demo funcionando...',
            service: 'api-demo',
            version: '1.0.0'
        }));
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({
        message: 'Recurso no encontrado'
    }));
});

server.listen(PORT, () => {
    console.log(`API escuchando en puerto ${PORT}`);
});
