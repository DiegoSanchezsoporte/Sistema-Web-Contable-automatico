import { Handler } from '@netlify/functions';
import { checkAuth } from './_lib/authGuard';
import { SupabaseDriver } from './_lib/supabase';
import { GitHubDriver } from './_lib/github';

export const handler: Handler = async (event, context) => {
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Storage-Mode',
        'Content-Type': 'application/json'
    };

    if (event.httpMethod !== 'GET') {
        return { statusCode: 405, headers, body: 'Make a GET request' };
    }

    const { path } = event.queryStringParameters || {};
    if (!path) {
        return { statusCode: 400, headers, body: JSON.stringify({ message: 'Missing path param' }) };
    }

    const user = checkAuth(event.headers);
    if (!user) {
        return { statusCode: 401, headers, body: JSON.stringify({ message: 'Unauthorized' }) };
    }

    try {
        const mode = event.headers['x-storage-mode'] || event.headers['X-Storage-Mode'] || 'supabase';
        let content: string | null = null;

        if (mode === 'github') {
            content = await GitHubDriver.readFile(path);
        } else {
            content = await SupabaseDriver.readFile(path);
        }

        if (content === null) {
            return { statusCode: 404, headers, body: JSON.stringify({ message: 'File not found' }) };
        }

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ content, path })
        };

    } catch (e: any) {
        console.error("Read Error:", e);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ message: e.message || 'Error reading file' })
        };
    }
};
