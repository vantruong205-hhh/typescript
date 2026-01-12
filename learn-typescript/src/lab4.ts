// Bai 1
type Student = {
  id: number;
  name: string;
  score: number;
};

// Bai 2
interface User {
  id: number;
  email: string;
  phone?: string;
}

// Bai 3
type Calculate = (a: number, b: number) => number;
const add: Calculate = (a, b) => {
  return a + b;
};

const multiply: Calculate = (a, b) => {
  return a * b;
};
console.log(add(3, 4));       // 7
console.log(multiply(3, 4)); // 12


// Bai 4
type ApiStatus = "idle" | "loading" | "success" | "error";
function logStatus(status: ApiStatus): void {
  if (status === "loading") {
    console.log("Đang tải...");
  } else if (status === "success") {
    console.log("Thành công");
  } else if (status === "error") {
    console.log("Có lỗi xảy ra");
  }
}
logStatus("loading");
logStatus("success");
logStatus("error");

