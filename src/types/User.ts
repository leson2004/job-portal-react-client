export interface User {
  _id: string;
  fullName: string;
  email: string;
  password?: string;
  address: string;
  phone: string;
  birthDay: Date;
  typeLogin: string;
  avatar: string;
  gender: string;
  role: string;
  balance: number;
}
