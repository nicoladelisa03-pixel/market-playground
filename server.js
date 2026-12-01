const http = require('node:http');
const fs = require('node:fs');
const { DatabaseSync } = require('node:sqlite');
const { calculateNoPrice } = require('./price');

const db = new DatabaseSync('market.db');

db.exec(`CREATE TABLE IF NOT EXISTS market (
    id INTEGER PRIMARY KEY,
    yes_price INTEGER NOT NULL
)`);

db.prepare(
    'INSERT OR IGNORE INTO market (id, yes_price) VALUES (1, 42)'
).run();

const readPrice = db.prepare(
    'SELECT yes_price FROM market WHERE id = 1'
);

const savePrice = db.prepare(
    'UPDATE market SET yes_price = ? WHERE id = 1'
);

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/api/market') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (!Number.isInteger(data.yesPrice) ||
                    data.yesPrice < 0 || data.yesPrice > 100) {
                    res.writeHead(400);
                    res.end('Invalid price');
                    return;
                }

                savePrice.run(data.yesPrice);
                const yesPrice = data.yesPrice;
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    yesPrice,
                    noPrice: calculateNoPrice(yesPrice)
                }));
            } catch {
                res.writeHead(400);
                res.end('Invalid JSON');
            }
        });

        return;
    }
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(fs.readFileSync('index.html'));
        return;
    }

    if (req.method === 'GET' && req.url === '/price.js') {
        res.writeHead(200, { 'Content-Type': 'text/javascript' });
        res.end(fs.readFileSync('price.js'));
        return;
    }

    if (req.method === 'GET' && req.url === '/api/market') {
        const yesPrice = readPrice.get().yes_price;


        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            question: 'Bitcoin reaches $150,000 by 2027?',
            yesPrice: yesPrice,
            noPrice: calculateNoPrice(yesPrice)
        }));

        return;
    }

    res.writeHead(404);
    res.end('Not found');
});

server.listen(3000, () => {
    console.log('Server attivo su http://localhost:3000/api/market');
});
