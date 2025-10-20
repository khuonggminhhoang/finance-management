export enum IMAGE_TYPE {
  ICON_BANK = 'IMAGE_TYPE.ICON_BANK',
  ICON_MISC = 'IMAGE_TYPE.ICON_MISC',
  AVATAR = 'IMAGE_TYPE.AVATAR',
  FLAG = 'IMAGE_TYPE.FLAG',
}

export interface IImage {
  id: number;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  url: string;
  type: IMAGE_TYPE;
}
