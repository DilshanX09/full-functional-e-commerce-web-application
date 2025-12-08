export type Review = {
     id: number;
     rating: number;
     comment: string;
     customerName: string;
     productId?: number;
     verifiedPurchase?: boolean;
     createdAt: string;
}

export type ReviewSummary = {
     stars5: number;
     stars4: number;
     stars3: number;
     stars2: number;
     stars1: number;
     totalReviews: number;
     averageRating: number;
}

export type Stock = {
     stockid: number;
     productId: number;
     quantity: number;
     price: number;
}

export type Product = {
     id: number;
     title: string;
     model: string;
     sku: string;
     specifications: string;
     description: string;
     warrantyPeriod: string;
     categoryName: string;
     brandName: string;
     conditionName: string;
     totalReviews: number;
     averageRating?: number;
     price?: number;
     stock?: string;
     quantity: number;
     imageUrls: string[];
     imageUrl?: string;
     reviewDTOList: Review[];
     stockDTOList: Stock[];

}


export type CartProductProps = {
     id: string | number,
     title: string,
     quantity: number,
     category: string,
     price: string,
}

export type ProductUI = {
     id: string;
     name: string;
     description: string;
     price: number;
     rating?: number;
     reviews: number;
     brand?: string;
     category: string;
     stock?: 'in_stock' | 'out_of_stock';
     condition: string;
     image?: string;
     images?: string[];
}