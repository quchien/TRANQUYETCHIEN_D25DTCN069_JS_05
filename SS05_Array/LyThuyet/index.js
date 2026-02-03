console.log("Hello");

// Cách khởi tạo mảng, in ra độ dài mảng
let listNumber = [1, 2, 3, 4, 5, 6, 7];
let numbers = [];

// Lấy giá trị trong mảng
// Tại chỉ số thứ 3 (index = 3)
console.log(listNumber[3]); // Kết quả: 4

// Cập nhật giá trị trong mảng
// Cập nhật tại phần tử thứ 5 (index = 4)
listNumber[4] = 10;
console.log(`Phần tử thứ 5 sau khi cập nhật : ${listNumber[4]}`);

// Xóa giá trị trong mảng
// Xóa phần tử tại đầu mảng : shift()
console.log(`${listNumber} : ${listNumber.length}`);
listNumber.shift();
console.log(`${listNumber} : ${listNumber.length}`);

// Xóa phần tử tại cuối mảng : pop()
console.log(`${listNumber} : ${listNumber.length}`);
listNumber.pop();
console.log(`${listNumber} : ${listNumber.length}`);

// Xóa phần tử tại vị trí bất kỳ
console.log(`${listNumber} : ${listNumber.length}`);
listNumber.splice(3, 1); // Xóa phần tử tại index = 3
console.log(`${listNumber} : ${listNumber.length}`);
