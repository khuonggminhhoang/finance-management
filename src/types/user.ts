import { IImage } from '@/types/image';
import { ICurrency } from '@/types/currency';

export interface UserResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string | null;
  firstName?: string;
  lastName?: string;
  dob?: Date;
  phoneNumber?: string;
  email?: string;
  username?: string;
  imageId?: number;
  googleId?: string;
  currencyId?: number;
  image?: IImage;
  currency?: ICurrency;
}

export type User = UserResponse;
export type IUpdateProfile = Partial<
  { photoFile?: File } & Pick<
    UserResponse,
    | 'firstName'
    | 'lastName'
    | 'dob'
    | 'phoneNumber'
    | 'imageId'
    | 'image'
    | 'currencyId'
    | 'currency'
  >
>;
