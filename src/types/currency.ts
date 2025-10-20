import { IImage } from '@/types/image';

export interface ICurrency {
  id: number;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  symbol?: string;
  iso?: string;
  iso3?: string;
  name: string;
  niceName: string;
  currency: string;
  exchangeRate?: string;
  imageId?: number;
  image?: IImage;
}
