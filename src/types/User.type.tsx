export type UserProfile = {
     id: number,
     firstName: string,
     lastName: string,
     email: string,
     mobile: string,
     addressLineOne: string,
     status: { id: number, value: string },
     provinceId: number,
     cityId: number,
     postalCode: string
     updatedAt: string,
     createdAt: string,
     isLogged: boolean,
}

export type User = {
     id: number;
     email: string;
     firstName: string;
     lastName: string;
     createdAt: string;
     updatedAt: string;
}

export type UserAddress = {
     id: number,
     isPrimary: boolean,
     lineOne: string,
     lineTwo?: string,
     postalCode: string,
     provinceId: number,
     provinceName: string,
     cityId: number,
     cityName: string,
     mobile: string,
     userId: number
}