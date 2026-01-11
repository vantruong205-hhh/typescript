// Tạo type Product có các trường sau:

// name: string
// price: number
// sale: boolean
// rate: enum {low : 'Thấp', medium: 'Trung bình', hight : 'Cao'}
enum Rate {
    low = "Thấp",
    medium = "Trung bình",
    hight = "Cao"
}

// Tạo mảng listProducts có các phần tử có kiểu Product
type Product = {
    name: string;
    price: number;
    sale: boolean;
    rate: Rate;
    description?: string; // thêm để gán sau
};

// Nhập ít nhất 5 phần tử
let listProducts: Product[] = [
    { name: "Sản phẩm A", price: 3, sale: true, rate: Rate.low },
    { name: "Sản phẩm B", price: 6, sale: false, rate: Rate.medium },
    { name: "Sản phẩm C", price: 10, sale: true, rate: Rate.hight },
    { name: "Sản phẩm D", price: 5, sale: false, rate: Rate.medium },
    { name: "Sản phẩm E", price: 8, sale: true, rate: Rate.hight }
];
// Viết hàm thêm mới 1 phần tử vào mảng listProducts có key = description, có giá trị = 'Tốt' nếu price > 5, 'Bình thường' nếu price <=5 (sử dụng map)
function addDescription(products: Product[]): Product[] {
    return products.map(product => ({
        ...product,
        description: product.price > 5 ? "Tốt" : "Bình thường"
    }));
}

listProducts = addDescription(listProducts);

// Viết hàm hiển thị danh sách sản phẩm: (Tên sản phẩm, giá bán, trạng thái sale,Đánh giá) (Sử dụng forEach)
function showProducts(products: Product[]): void {
    products.forEach(product => {
        console.log(
            `Tên: ${product.name} | Giá: ${product.price} | Sale: ${product.sale ? "Có" : "Không"} | Đánh giá: ${product.rate}`
        );
    });
}

showProducts(listProducts);

// Viết hàm tính tổng giá bán sản phẩm (sử dụng reduce)
function totalPrice(products: Product[]): number {
    return products.reduce((total, product) => total + product.price, 0);
}

console.log("Tổng giá bán:", totalPrice(listProducts));

// Viết hàm lọc những sản phẩm đang Sale và đánh giá từ Trung bình trở lên (Sử dụng filter)
function filterSaleAndRate(products: Product[]): Product[] {
    return products.filter(
        product =>
            product.sale === true &&
            (product.rate === Rate.medium || product.rate === Rate.hight)
    );
}

console.log("Sản phẩm sale & đánh giá từ Trung bình trở lên:");
console.log(filterSaleAndRate(listProducts));