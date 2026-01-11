var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// Hàm tính điểm trung bình (Return type + Arrow Function)
var averageScore = function () {
    var scores = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        scores[_i] = arguments[_i];
    }
    if (scores.length === 0)
        return 0;
    var total = scores.reduce(function (sum, score) { return sum + score; }, 0);
    return total / scores.length;
};
console.log("Điểm trung bình:", averageScore(7, 8, 9));
var isEven = function (num) {
    return num % 2 === 0;
};
console.log("Số 10 là chẵn?", isEven(10));
console.log("Số 7 là chẵn?", isEven(7));
var createUser = function (name, age, role, email) {
    if (role === void 0) { role = "user"; }
    var user = {
        name: name,
        age: age,
        role: role
    };
    if (email !== undefined) {
        user.email = email;
    }
    return user;
};
console.log(createUser("Trường", 20));
console.log(createUser("Ngọc", 18, "admin", "nvt203205@gmail.com"));
var handleProducts = function () {
    var products = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        products[_i] = arguments[_i];
    }
    var newProduct = {
        name: "Sản phẩm mới",
        price: 100
    };
    return __spreadArray(__spreadArray([], products, true), [newProduct], false);
};
var productList = [
    { name: "Áo", price: 50 },
    { name: "Quần", price: 80 }
];
var resultProducts = handleProducts.apply(void 0, productList);
console.log("Danh sách sản phẩm:", resultProducts);
