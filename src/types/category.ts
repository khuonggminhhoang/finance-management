import { IImage } from '@/types/image';

export enum CATEGORY_TYPE {
  INCOME = 'CATEGORY_TYPE.INCOME',
  EXPEND = 'CATEGORY_TYPE.EXPEND',
  SAVING = 'CATEGORY_TYPE.SAVING',
}

export const categoryType = {
  [CATEGORY_TYPE.INCOME]: 'Income',
  [CATEGORY_TYPE.EXPEND]: 'Expend',
  [CATEGORY_TYPE.SAVING]: 'Saving',
};

export interface ICategory {
  id?: number;
  name: string;
  imageId?: number;
  image?: IImage;
  type?: CATEGORY_TYPE;
  createdAt?: Date;
  photoFile?: File;
  userId?: number;
}

export type IUpdateCategory = Partial<
  Pick<ICategory, 'name' | 'type' | 'photoFile'>
>;
