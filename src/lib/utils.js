import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge'; // ✅ Corrected

export const cn = (...inputs) => {
    return twMerge(clsx(inputs));
};
