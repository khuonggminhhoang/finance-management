import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { accountService } from '@/services/accountService';
import { IAccount, UpdateAccount } from '@/types/account';

export function useAccount() {
  const createAccount = async (accountData: IAccount) => {
    try {
      const response = await accountService.create(accountData);
      toast.success('Create account successfully');
      return response.data as IAccount;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data?.message
          : `Error query Database, can't create account`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  const retrieveAccounts = async () => {
    try {
      const response = await accountService.list();
      return (response.data as IAccount[]) ?? [];
    } catch {
      return [];
    }
  };

  const deleteAccount = async (id: number) => {
    try {
      await accountService.softDelete(id);
      toast.success('Delete account successfully');
      return true;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data.message
          : `Error query Database, can't delete account`;
      toast.error('Error Database', { description: errMsg });
      return false;
    }
  };

  const updateAccount = async (id: number, body: UpdateAccount) => {
    try {
      const response = await accountService.updateOne(id, body);
      toast.success('Update account successfully');
      return response.data as IAccount;
    } catch (error: unknown) {
      const errMsg =
        error instanceof AxiosError
          ? error?.response?.data.message
          : `Error query Database, can't update account`;
      toast.error('Error Database', { description: errMsg });
      return null;
    }
  };

  return { createAccount, retrieveAccounts, deleteAccount, updateAccount };
}
