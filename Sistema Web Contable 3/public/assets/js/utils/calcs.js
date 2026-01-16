export const Calcx = {
    calculateIVA(amount, rate = 0.19) {
        return amount * rate;
    },

    calculateTotal(items) {
        return items.reduce((sum, item) => sum + (item.qty * item.price), 0);
    },

    validateBalance(debe, haber) {
        return Math.abs(debe - haber) < 0.01;
    }
};
