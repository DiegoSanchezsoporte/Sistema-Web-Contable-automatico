import { createClient } from '@supabase/supabase-js';

const getClient = () => {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) throw new Error('Missing Supabase credentials');
    return createClient(url, key);
};

const BUCKET = process.env.SUPABASE_BUCKET || 'conta-data';

export const SupabaseDriver = {
    async saveFile(path: string, content: string | Buffer, isBinary: boolean = false) {
        const supabase = getClient();

        // Remove leading slash if present
        const cleanPath = path.startsWith('/') ? path.slice(1) : path;

        const { error } = await supabase.storage
            .from(BUCKET)
            .upload(cleanPath, content, {
                upsert: true,
                contentType: isBinary ? 'application/octet-stream' : 'application/json'
            });

        if (error) throw error;
        return true;
    },

    async readFile(path: string) {
        const supabase = getClient();
        const cleanPath = path.startsWith('/') ? path.slice(1) : path;

        const { data, error } = await supabase.storage
            .from(BUCKET)
            .download(cleanPath);

        if (error) throw error;

        return await data.text(); // Assuming text for JSON/CSV usually
    },

    async listFiles(path: string) {
        const supabase = getClient();
        const cleanPath = path.startsWith('/') ? path.slice(1) : path;

        const { data, error } = await supabase.storage
            .from(BUCKET)
            .list(cleanPath);

        if (error) throw error;
        return data;
    }
};
