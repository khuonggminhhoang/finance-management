import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { supplierService } from '@/services/supplierService';

export function useSupplier() {
  const retrieveSupplier = async (query: string) => {
    try {
      const suppliers = await supplierService.list(query);
      return suppliers ?? [];
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't get supplier`;
      toast.error('Error Database', { description: errMsg });
      return [];
    }
  };

  return { retrieveSupplier };
}
