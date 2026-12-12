const myInfo= {
    "name": "Phong",
    favoriteNumber: "24",
    adress :"Hanoi",
    isLoveCoding : true,
    codingClass:{
        name : "lop1",
        level: "Playwright junior"
    }
}
console.log(myInfo);

console.log(myInfo.name);
console.log(myInfo.codingClass.name);
// có thể thay băng dấu ngoặc vuông 
console.log(myInfo["name"]);
console.log(myInfo["codingClass"]["name"]);