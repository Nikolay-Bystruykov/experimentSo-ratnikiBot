const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const https = require('https');
const fs = require('fs');

// Токен бота
const token = '8025724507:AAEOOz_rfG8p7aC4WNznIuO_j15IgMXjbDE';
const bot = new TelegramBot(token, { polling: false }); // отключаем polling

// Настройка Express
const app = express();
app.use(express.json());

// Обработчик вебхука
app.post(`/bot${token}`, (req, res) => {
    bot.processUpdate(req.body);
    res.sendStatus(200);
});

// Обработка команды /start
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Привет! Это мой бот, отвечающий на любые сообщения.');
});

// Обработка любого сообщения
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text;

    // Ответ на любое сообщение
    bot.sendMessage(chatId, `Ты написал: ${text}`);
});

// Порт, на котором будет работать сервер
const PORT = process.env.PORT || 3000;

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});