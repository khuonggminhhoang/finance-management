import { IImage } from '@/types/image';
import { ICurrency } from '@/types/currency';
import { ISupplier } from '@/types/supplier';

export enum ACCOUNT_TYPE {
  CASH = 'ACCOUNT_TYPE.CASH',
  BANK_ACCOUNT = 'ACCOUNT_TYPE.BANK_ACCOUNT',
  E_WALLET = 'ACCOUNT_TYPE.E_WALLET',
}

export const accountType = {
  [ACCOUNT_TYPE.CASH]: 'Tiền mặt',
  [ACCOUNT_TYPE.BANK_ACCOUNT]: 'Tài khoản ngân hàng',
  [ACCOUNT_TYPE.E_WALLET]: 'Ví điện tử',
};

export interface IAccount {
  id?: number;
  name: string;
  type: ACCOUNT_TYPE;
  description?: string;
  balance?: number;
  supplierId?: number;
  currencyId?: number;
  imageId?: number;
  image?: IImage;
  currency?: ICurrency;
  supplier?: ISupplier;
}

export type UpdateAccount = Pick<IAccount, 'name' | 'description' | 'balance'>;
