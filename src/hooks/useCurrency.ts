import { currencyService } from '@/services/currencyService';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { ICurrency } from '@/types/currency';

export function useCurrency() {
  const retrieveCurrencies = async () => {
    try {
      const currencies = await currencyService.list();
      return (currencies.data as ICurrency[]) ?? [];
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get currencies`;
      toast.error('Error Database', { description: errMsg });
      return [];
    }
  };

  return { retrieveCurrencies };
}
