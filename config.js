import 'dotenv/config';

export const apiKey = process.env.GEMINI_API_KEY;
export const model = "gemma-3-12b-it";

const config = {
    apiKey,
    model
};

if (!apiKey) {
    throw new Error('GEMINI_API_KEY no está configurado en el archivo .env');
}

export default config;
