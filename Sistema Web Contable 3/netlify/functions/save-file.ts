import { Handler } from '@netlify/functions';
import { checkAuth } from './_lib/authGuard';
import { SupabaseDriver } from './_lib/supabase';
import { GitHubDriver } from './_lib/github';

export const handler: Handler = async (event, context) => {
    // CORS headers
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Storage-Mode',
        'Content-Type': 'application/json'
    };

    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: '' };
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, headers, body: 'Make a POST request' };
    }

    // Auth
    const user = checkAuth(event.headers);
    if (!user) {
        return { statusCode: 401, headers, body: JSON.stringify({ message: 'Unauthorized' }) };
    }

    try {
        const { path, content, isBinary } = JSON.parse(event.body || '{}');
        const mode = event.headers['x-storage-mode'] || event.headers['X-Storage-Mode'] || 'supabase';

        if (!path || content === undefined) {
            return { statusCode: 400, headers, body: JSON.stringify({ message: 'Missing path or content' }) };
        }

        if (mode === 'github') {
            await GitHubDriver.saveFile(path, content, isBinary);
        } else {
            await SupabaseDriver.saveFile(path, content, isBinary);
        }

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ success: true, path })
        };

    } catch (e: any) {
        console.error("Save Error:", e);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ message: e.message || 'Internal Server Error' })
        };
    }
};
