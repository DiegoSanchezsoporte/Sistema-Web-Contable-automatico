import { Handler } from '@netlify/functions';
import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'default-demo-secret-do-not-use-in-prod';

export const handler: Handler = async (event, context) => {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Make a POST request' };
    }

    try {
        const { username, password } = JSON.parse(event.body || '{}');

        // Demo Credentials - in prod these should be env vars or securely stored
        if (username === 'admin' && password === '1234567') {
            const token = jwt.sign(
                { user: 'admin', role: 'admin' },
                SECRET,
                { expiresIn: '8h' }
            );

            return {
                statusCode: 200,
                body: JSON.stringify({ token, role: 'admin' })
            };
        }

        return { statusCode: 401, body: JSON.stringify({ message: 'Credenciales inválidas' }) };
    } catch (e) {
        return { statusCode: 400, body: JSON.stringify({ message: 'Error procesando solicitud' }) };
    }
};
