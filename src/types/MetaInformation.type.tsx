export interface Brand {
     id: number;
     name: string;
     description: string;
     website: string;
}

export interface Category {
     id: number;
     name: string;
     description: string;
     status: { id: number, value: string };
}

export interface Condition {
     id: number;
     value: string;
}

export interface Province {
     id: number;
     name: string;
}

export interface City {
     id: number;
     name: string;
}