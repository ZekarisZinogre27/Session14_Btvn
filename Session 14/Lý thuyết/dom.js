/*

DOM: document object model (mô hình tài liệu dạng ĐỐI TƯỢNG)
AI TẠO RA DOM?
    Khi trang web được tải lên trình duyệt sẽ tạo ra mô hình cây DOM
    GIÚP:
        + thêm, sửa, xóa các phẩn tử HTML
        + thêm sửa xóa các thuộc tính của các phẩn tử HTML
        + tạo sự kiện tương tác với giao diện (click, hover, submit...)
    
    CÁC THÀNH PHẦN TRONG DOM
    1.ELEMENT
        CÁC CÁCH LẤY ELEMENT
        + lấy theo id: document .getElementById("heading")
            ==> trả về duy nhất ĐỐI TƯỢNG ELEMENT vì id là duy nhất
        + lấy theo class: document.getElementsByClassName("title")
            ==> trả về HTML collection (gần giống mảng)
        + lấy theo tên thẻ (tagName): document.getElementsByTagName("p")
            ==> trả về HTML collection (gần giống mảng)
    2.ATRIBUTE : THUỘC TÍNH
    3.TEXT: NỘI DUNG
ĐỐI TƯỢNG THỰC TẾ
    THUỘC TÍNH
    PHƯƠNG THỨC
*/
let student={
    name:"thu",
    email:"thu@gmail.com",
    say: ()=>{
        console.log("xin chào!");
    }
}
// student.say();
document.write();
Math.random();
console.log();
let getElementsByClassName = document.getElementsByClassName("title");
console.log("getElementsByClassName",getElementsByClassName[1]);
let getElementsByTagName = document.getElementsByTagName("p");
console.log("getElementsByClassName",getElementsByTagName);

function login() {
    console.log("đăng nhập")
}

function checkInput(params) {
    console.log(111);
}

let element 

// function đổi màu text
let flag=true;
function changeColor() {
    let elementH1= document.getElementById("heading")[0];
    // elementH1.style.color="red";

}
let user={

}
user.name="Đức"











class Person{

}