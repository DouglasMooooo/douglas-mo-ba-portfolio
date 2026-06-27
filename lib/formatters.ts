export const currency = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 }).format;
export const percent = (value: number, digits = 1) => `${(value * 100).toFixed(digits)}%`;
export const number = new Intl.NumberFormat("en-AU").format;
