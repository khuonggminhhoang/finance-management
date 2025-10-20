import { safeNumber } from '@/utils/common';

export function calculatePercent(amount: number, total: number) {
  return safeNumber((amount * 100) / total);
}
