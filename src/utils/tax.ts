const parsedRate = Number(process.env.NEXT_PUBLIC_TAX_RATE ?? process.env.TAX_RATE ?? 0.08);

export const TAX_RATE = Number.isFinite(parsedRate) && parsedRate >= 0 ? parsedRate : 0.08;

export const TAX_PERCENT = Math.round(TAX_RATE * 100);

export const TAX_LABEL = `Estimated tax (${TAX_PERCENT}%)`;
