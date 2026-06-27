export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
export const rate = (part: number, whole: number) => whole === 0 ? 0 : part / whole;
export const roi = (returnValue: number, investment: number) => investment === 0 ? 0 : (returnValue - investment) / investment;
export const debtToIncome = (debt: number, income: number) => rate(debt, income);
