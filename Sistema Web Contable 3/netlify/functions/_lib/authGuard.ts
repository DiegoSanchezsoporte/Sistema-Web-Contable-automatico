import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'default-demo-secret-do-not-use-in-prod';

export const checkAuth = (headers: any) => {
    const authHeader = headers.authorization || headers.Authorization;
    if (!authHeader) return null;

    const token = authHeader.replace('Bearer ', '');
    try {
        const decoded = jwt.verify(token, SECRET);
        return decoded;
    } catch (e) {
        return null; // Invalid
    }
};
