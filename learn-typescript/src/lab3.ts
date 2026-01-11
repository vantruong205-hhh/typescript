// Hàm tính điểm trung bình (Return type + Arrow Function)
const averageScore = (...scores: number[]): number => {
    if (scores.length === 0) return 0;
    const total = scores.reduce((sum, score) => sum + score, 0);
    return total / scores.length;
};

console.log("Điểm trung bình:", averageScore(7, 8, 9));

// Định nghĩa kiểu hàm kiểm tra số chẵn lẻ (Function as Type)
type CheckEvenOdd = (num: number) => boolean;

const isEven: CheckEvenOdd = (num) => {
    return num % 2 === 0;
};

console.log("Số 10 là chẵn?", isEven(10));
console.log("Số 7 là chẵn?", isEven(7));

// Hàm tạo thông tin người dùng (Default + Optional Parameter)
type User = {
    name: string;
    age: number;
    email?: string;
    role: string;
};

const createUser = (
    name: string,
    age: number,
    role: string = "user",
    email?: string
): User => {
    const user: User = {
        name,
        age,
        role
    };

    if (email !== undefined) {
        user.email = email;
    }

    return user;
};

console.log(createUser("Trường", 20));
console.log(createUser("Ngọc", 18, "admin", "nvt203205@gmail.com"));

// Hàm xử lý danh sách sản phẩm (Spread + Rest)
type Product = {
    name: string;
    price: number;
};

const handleProducts = (
    ...products: Product[]
): Product[] => {
    const newProduct: Product = {
        name: "Sản phẩm mới",
        price: 100
    };

    return [...products, newProduct];
};

const productList: Product[] = [
    { name: "Áo", price: 50 },
    { name: "Quần", price: 80 }
];

const resultProducts = handleProducts(...productList);

console.log("Danh sách sản phẩm:", resultProducts);