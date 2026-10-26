export interface Product{
    readonly productId: number;
    categoryId?: number;
    productName: string;
    unitsInStock: number;
    unitPrice: number;
}

const testUrun1: Product={
    productId:123,
    productName:"Test",
    // categoryId:1,
    unitPrice:100,
    unitsInStock:10
};
testUrun1.productId= 999;
