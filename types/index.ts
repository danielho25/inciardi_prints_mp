export type PrintSize = 'small' | 'medium' | 'large' | 'extra-large';
export type PrintCategory = 'food' | 'plants' | 'objects' | 'abstract';
export type ListingType = 'sale' | 'trade' | 'both';

export interface InciardiPrint {
  id: string;
  title: string;
  category: PrintCategory;
  size: PrintSize;
  imageUrl: string;
  price: number;
  isForTrade: boolean;
  listingType: ListingType;
  description?: string;
  createdAt: string;
  updatedAt: string;
  sellerId: string;
  sellerName: string;
  isSold: boolean;
  edition?: string; // e.g., "Limited Edition of 50"
}

export interface Listing extends InciardiPrint {
  // Same as InciardiPrint for now, can extend later
}
