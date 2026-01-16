import { Octokit } from 'octokit';

const getOctokit = () => {
    const token = process.env.GITHUB_TOKEN;
    if (!token) throw new Error('Missing GitHub Token');
    return new Octokit({ auth: token });
};

const OWNER = process.env.GITHUB_OWNER;
const REPO = process.env.GITHUB_REPO;
const DATA_PATH = process.env.DATA_PATH || 'data';

// Helper to ensure path starts with data path
const getFullPath = (path: string) => {
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    // If path already starts with DATA_PATH, assume it is correct, else prepend
    if (cleanPath.startsWith(DATA_PATH)) return cleanPath;
    return `${DATA_PATH}/${cleanPath}`;
    // Actually user requirement says /data so maybe passed path already has it?
    // Let's assume input path is relative to root of "store".
    // If store is mapped to repo/data, then we prepend.
};

export const GitHubDriver = {
    async saveFile(path: string, content: string | Buffer, isBinary: boolean = false) {
        if (!OWNER || !REPO) throw new Error('Missing GitHub Owner/Repo env vars');
        const octokit = getOctokit();
        const fullPath = getFullPath(path);

        // Try to get existing file to get SHA
        let sha: string | undefined;
        try {
            const { data } = await octokit.rest.repos.getContent({
                owner: OWNER,
                repo: REPO,
                path: fullPath,
            });
            if (!Array.isArray(data)) {
                sha = data.sha;
            }
        } catch (e: any) {
            // Ignore 404
            if (e.status !== 404) throw e;
        }

        // Encode content
        const contentBase64 = Buffer.isBuffer(content)
            ? content.toString('base64')
            : Buffer.from(content).toString('base64');

        await octokit.rest.repos.createOrUpdateFileContents({
            owner: OWNER,
            repo: REPO,
            path: fullPath,
            message: `Update ${fullPath} via ContaFolder Web`,
            content: contentBase64,
            sha,
            committer: {
                name: 'ContaFolder Bot',
                email: 'bot@contafolder.web'
            }
        });

        return true;
    },

    async readFile(path: string) {
        if (!OWNER || !REPO) throw new Error('Missing GitHub Owner/Repo env vars');
        const octokit = getOctokit();
        const fullPath = getFullPath(path);

        try {
            const { data } = await octokit.rest.repos.getContent({
                owner: OWNER,
                repo: REPO,
                path: fullPath,
            });

            if (Array.isArray(data)) throw new Error('Path is a directory, not a file');

            // Content is base64
            const content = Buffer.from(data.content, 'base64').toString('utf-8');
            return content;
        } catch (e: any) {
            if (e.status === 404) return null; // Compatible with behavior
            throw e;
        }
    },

    async listFiles(path: string) {
        if (!OWNER || !REPO) throw new Error('Missing GitHub Owner/Repo env vars');
        const octokit = getOctokit();
        const fullPath = getFullPath(path);

        try {
            const { data } = await octokit.rest.repos.getContent({
                owner: OWNER,
                repo: REPO,
                path: fullPath,
            });

            if (!Array.isArray(data)) {
                // Single file, return it as item
                return [data];
            }
            return data;
        } catch (e: any) {
            if (e.status === 404) return [];
            throw e;
        }
    }
};
