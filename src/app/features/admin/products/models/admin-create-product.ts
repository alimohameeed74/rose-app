export interface AdminCreateProduct {
  title: string;
  description: string;
  stock: number;
  price: number;
  discountType: string;
  discountValue: number;
  categoryId: string;
  cover: string;
  gallery: any[];
}
