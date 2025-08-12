// Cài đặt thư viện numeric.js (chạy trong Node.js)
// npm install numeric

const numeric = require('numeric');

// Hàm định nghĩa hệ phương trình vi phân: dy/dt = f(t, y)
function odeFunc(t, y) {
    // Ví dụ: phương trình dy/dt = -y
    return -y;
}

// Hàm giải ODE bằng phương pháp Euler
function solveEuler(f, y0, t0, tEnd, h) {
    let t = t0;
    let y = y0;
    const solution = [{t, y}];
    
    while (t < tEnd) {
        y = y + h * f(t, y);
        t = t + h;
        solution.push({t, y});
    }
    
    return solution;
}

// Giải phương trình dy/dt = -y, y(0) = 1 từ t=0 đến t=10 với bước h=0.1
const solution = solveEuler(odeFunc, 1, 0, 10, 0.1);

console.log("Kết quả giải ODE bằng phương pháp Euler:");
console.log(solution.slice(0, 5)); // Hiển thị 5 kết quả đầu