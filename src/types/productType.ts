export type Rating = {
  rate: number;
  count: number;
};

export type FurnitureCategory =
  | "sofa"
  | "chair"
  | "table"
  | "bed"
  | "storage"
  | "lighting"
  | "desk";

export type FurnitureProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: FurnitureCategory;
  image: string;
  rating: Rating;
};

export interface productType{
    id:number;
    title:string;
    price:number;
    image:string;
    description:string;
    category:string,
    rating:number,
    count:number,
    rate:number
}