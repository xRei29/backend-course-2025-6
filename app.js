const express = require('express');
const { program } = require('commander');
const path = require('path');
const fs = require('fs');

// Парсинг аргументів командного рядка
program
  .requiredOption('-h, --host <host>', 'Host address')
  .requiredOption('-p, --port <port>', 'Port number')
  .requiredOption('-c, --cache <cache>', 'Cache directory path')
  .parse(process.argv);

const { host, port, cache } = program.opts();

// Створення директорії для кешу, якщо її немає
if (!fs.existsSync(cache)) {
  fs.mkdirSync(cache, { recursive: true });
  console.log(`Created cache directory: ${cache}`);
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Прості HTML сторінки
app.get('/RegisterForm.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'RegisterForm.html'));
});

app.get('/SearchForm.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'SearchForm.html'));
});

// Простий тестовий маршрут
app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// Запуск сервера
app.listen(port, host, () => {
  console.log(`Inventory service running at http://${host}:${port}`);
  console.log(`Test page: http://${host}:${port}/RegisterForm.html`);
});