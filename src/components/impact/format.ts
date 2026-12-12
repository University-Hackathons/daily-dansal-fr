/** "8.1": estimates keep one decimal, so they never look more precise than they are. */
export const formatKg = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 1 });
