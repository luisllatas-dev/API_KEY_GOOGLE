import express from "express";
import cors from "cors";

import { apiKey, model } from './config.js';
import { GoogleGenerativeAI } from "@google/generative-ai";
const genAI = new GoogleGenerativeAI(apiKey);

const app = express()

app.use(cors())
app.use(express.json())

const PORT = 3000

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/saludo/:nombre', (req, res) => {
    const nombre = req.params.nombre
    res.send(`Hola ${nombre}`)
})

app.post('/api/consultar', async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) {
        return res.status(400).json({ error: 'Falta el prompt' })
    }

    try {
        const generativeModel = genAI.getGenerativeModel({ model: model });
        const result = await generativeModel.generateContent(prompt);
        res.json({ respuesta: result.response.text() });
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar' })
    }

})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})