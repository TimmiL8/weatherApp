require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());

const API_KEY = process.env.API_KEY;

app.get('/api/weather', async (req, res) => {

    const { location } = req.query;

    if (!location) {
        return res.status(400).json({ error: 'Параметр location є обов\'язковим' });
    }

    const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${location}`;

    try {
        const apiResponse = await fetch(apiUrl);

        if (!apiResponse.ok) {
            const errorData = await apiResponse.json();
            return res.status(apiResponse.status).json(errorData);
        }

        const data = await apiResponse.json();

        res.json(data);

    } catch (error) {
        console.error('Помилка на бекенді:', error);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
});

app.get('/api/search', async (req, res) => {

    const { location } = req.query;

    if (!location) {
        return res.status(400).json({ error: 'Параметр location є обов\'язковим' });
    }

    const apiUrl = `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${location}`;

    try {
        const apiResponse = await fetch(apiUrl);

        if (!apiResponse.ok) {
            const errorData = await apiResponse.json();
            return res.status(apiResponse.status).json(errorData);
        }

        const data = await apiResponse.json();

        res.json(data);

    } catch (error) {
        console.error('Помилка на бекенді (search):', error);
        res.status(500).json({ error: 'Внутрішня помилка сервера' });
    }
});

app.listen(PORT, () => {
    console.log(`Бекенд-сервер запущено на http://localhost:${PORT}`);
});

