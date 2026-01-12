"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Hàm tính điểm trung bình (Return type + Arrow Function)
const averageScore = (...scores) => {
    if (scores.length === 0)
        return 0;
    const total = scores.reduce((sum, score) => sum + score, 0);
    return total / scores.length;
};
console.log("Điểm trung bình:", averageScore(7, 8, 9));
const isEven = (num) => {
    return num % 2 === 0;
};
console.log("Số 10 là chẵn?", isEven(10));
console.log("Số 7 là chẵn?", isEven(7));
const createUser = (name, age, role = "user", email) => {
    const user = {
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
const handleProducts = (...products) => {
    const newProduct = {
        name: "Sản phẩm mới",
        price: 100
    };
    return [...products, newProduct];
};
const productList = [
    { name: "Áo", price: 50 },
    { name: "Quần", price: 80 }
];
const resultProducts = handleProducts(...productList);
console.log("Danh sách sản phẩm:", resultProducts);
