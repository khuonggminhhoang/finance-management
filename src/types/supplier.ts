import { IImage } from '@/types/image';

export enum SUPPLIER_TYPE {
  BANK = 'SUPPLIER_TYPE.BANK',
  E_WALLET = 'SUPPLIER_TYPE.E_WALLET',
}

export interface ISupplier {
  id: number;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: null;
  name: string;
  shortName: string;
  imageId?: number;
  code?: string;
  image?: IImage;
  type: SUPPLIER_TYPE;
}
