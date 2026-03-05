export type IconsType =
  | 'home'
  | 'gallery'
  | 'share'
  | 'profile'
  | 'search'
  | 'sussesToastClose'
  | 'errorToastClose';

export type Pet = {
  id: string;
  name: string;
  breed: string;
  age: string;
  price: string;
  image: string;
};

export type CartItem = Pet & {
  quantity: number;
};
