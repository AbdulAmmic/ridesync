// export type RideOption = {
//   id: string;
//   name: string;
//   price: number;
//   duration: number; // in minutes
//   provider: string;
//   description?: string;
//   imageUrl?: string;
// };




export interface Location {
  id: string;
  name: string;
  address?: string;
  type: 'home' | 'work' | 'recent' | 'suggestion';
}



export interface RideOption {
  id: string;
  name: string;
  provider: string;
  price: number;
  duration: number;
  seats: number;
  eta: string;
  isBestOption?: boolean;
  priceDifference?: number;
  imageUrl?: string;
  description?: string;
}