export interface AdminCategory {
  id: string;
  title: string;
  description: string;
  image: string | null;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
  subCategories: AdminSubcategory[];
  _count: Count;
}

export interface Count {
  products: number;
}

export interface AdminSubcategory {
  id: string;
  title: string;
  description: string;
  image: string | null;
  categoryId: string;
  immutable: boolean;
  createdAt: string;
  updatedAt: string;
}
