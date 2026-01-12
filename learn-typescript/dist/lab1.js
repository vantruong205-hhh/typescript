"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Viết 1 hàm trả về chu vi và diện tích hình chữ nhật
function rectangleInfo(width, height) {
    const perimeter = 2 * (width + height);
    const area = width * height;
    return {
        perimeter,
        area
    };
}
console.log(rectangleInfo(5, 10));
// Viết 1 hàm tính tổng nhiều số (không biết trước số lượng tham số), sử dụng rest parameter
function sumNumbers(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumNumbers(1, 2, 3, 4, 5));
// Viết hàm trả về số lượng xuất hiện của 1 kí tự trong chuỗi
function countCharacter(str, char) {
    let count = 0;
    for (let c of str) {
        if (c === char) {
            count++;
        }
    }
    return count;
}
console.log(countCharacter("typescript", "t"));
// Viết hàm trả về boolean kiểm tra 1 số có phải số nguyên tố
function isPrime(n) {
    if (n <= 1)
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
