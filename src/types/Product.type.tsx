export type Review = {
     id: number;
     rating: number;
     comment: string;
     customerName: string;
     productId: number;
     createdAt: string;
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
     specification: string;
     description: string;
     warrantyPeriod: string;
     categoryName: string;
     brandName: string;
     conditionName: string;
     totalReviews: number;
     averageRating: number;
     imageUrls: string[];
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