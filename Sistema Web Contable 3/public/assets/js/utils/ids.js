export const IDGenerator = {
    generate(type, lastId) {
        // Format: TYPE-YYYY-000001
        const year = new Date().getFullYear();
        if (!lastId) return `${type}-${year}-000001`;

        const parts = lastId.split('-');
        const seq = parseInt(parts[2]) + 1;
        return `${type}-${year}-${String(seq).padStart(6, '0')}`;
    }
};
