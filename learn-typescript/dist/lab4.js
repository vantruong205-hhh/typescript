"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const add = (a, b) => {
    return a + b;
};
const multiply = (a, b) => {
    return a * b;
};
console.log(add(3, 4)); // 7
console.log(multiply(3, 4)); // 12
function logStatus(status) {
    if (status === "loading") {
        console.log("Đang tải...");
    }
    else if (status === "success") {
        console.log("Thành công");
    }
    else if (status === "error") {
        console.log("Có lỗi xảy ra");
    }
}
logStatus("loading");
logStatus("success");
logStatus("error");
