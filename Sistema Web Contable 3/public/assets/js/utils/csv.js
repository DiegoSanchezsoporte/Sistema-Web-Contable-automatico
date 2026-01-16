export const CSV = {
    parse(csvText) {
        const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length === 0) return [];

        const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
        const result = [];

        for (let i = 1; i < lines.length; i++) {
            const obj = {};
            // Handle simple CSV (no quotes for now, or basic regex)
            // Advanced parsing requires a library, but requirement said "vanilla JS" or "frontend library".
            // Index.html has SheetJS, but that's for parsing .xlsx mostly.
            // Let's use simple split for comma, assuming no commas in values for this level of simplicity unless strictly required.
            // Or better: Regex for CSV.
            const row = lines[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
            if (!row) continue;

            headers.forEach((h, index) => {
                let val = row[index] ? row[index].trim() : '';
                if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
                obj[h] = val;
            });
            result.push(obj);
        }
        return result;
    },

    toCSV(jsonArray) {
        if (!jsonArray || jsonArray.length === 0) return '';
        const headers = Object.keys(jsonArray[0]);
        const headerRow = headers.join(',');

        const rows = jsonArray.map(obj => {
            return headers.map(h => {
                let val = obj[h] === null || obj[h] === undefined ? '' : String(obj[h]);
                if (val.includes(',') || val.includes('\n') || val.includes('"')) {
                    val = `"${val.replace(/"/g, '""')}"`;
                }
                return val;
            }).join(',');
        });

        return [headerRow, ...rows].join('\n');
    }
};
