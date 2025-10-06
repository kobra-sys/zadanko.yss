const http = require('http');
const fs = require('fs');
const url = require('url');
const PORT = 3000;

let visitCount = 0;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    if (path === '/') {
        visitCount++;
        res.write(`<html><body><h1>Witaj na stronie!</h1><p>Odwiedziłeś ją już ${visitCount} razy</p></body></html>`);
        res.end();

    } else if (path === '/add') {
        const name = query.name;
        if (!name) {
            res.write(`<html><body><p>Błąd: nie podano parametru <strong>name</strong>.</p></body></html>`);
            return res.end();
        }

        fs.appendFile('guests.txt', name + '\n', (err) => {
            if (err) {
                res.write(`<html><body><p>Błąd zapisu do pliku.</p></body></html>`);
            } else {
                res.write(`<html><body><p>Dodano gościa: <strong>${name}</strong></p></body></html>`);
            }
            res.end();
        });

    } else if (path === '/list') {
        fs.readFile('guests.txt', 'utf-8', (err, data) => {
            if (err || data.trim() === '') {
                res.write(`<html><body><p>Lista gości jest pusta.</p></body></html>`);
            } else {
                const names = data.trim().split('\n');
                const listItems = names.map(name => `<li>${name}</li>`).join('');
                res.write(`<html><body><h2>Lista gości:</h2><ul>${listItems}</ul></body></html>`);
            }
            res.end();
        });

    } else if (path === '/clear') {
        fs.writeFile('guests.txt', '', (err) => {
            if (err) {
                res.write(`<html><body><p>Wystąpił błąd podczas czyszczenia listy.</p></body></html>`);
            } else {
                res.write(`<html><body><p>Lista gości została wyczyszczona.</p></body></html>`);
            }
            res.end();
        });

    } else {
        res.statusCode = 404;
        res.write(`<html><body><h1>404 - Strona nie istnieje</h1></body></html>`);
        res.end();
    }
});

server.listen(PORT, () => {
    console.log(`Serwer działa na porcie ${PORT}`);
});