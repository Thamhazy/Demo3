const dai =5;
const rong =10;
const dientich = dai * rong;
console.log( `Dien tich hinh chu nhat la : ( ${dai} x ${rong} )= ${dientich}`)



/// nếu tính diện tích nhiều lần , mk có thể cho vào funtion
 function tinhdientich (dai,rong){
    const dientich = dai * rong;
console.log( `Dien tich hinh chu nhat la : ( ${dai} x ${rong} )= ${dientich}`)

 }
  tinhdientich(5,20);
  tinhdientich(1,2)

  //------------ tính diện tích dùng return---------------
 
 function tinhdientich (dai,rong){
    const dientich = dai * rong;
    return dientich
 }
        console.log(tinhdientich(5,100000))


//-------------------------------------------
  // a%2 === 0 => la so chan
  // a%2 !== 0 => la so lẻ

  function kiemtrasochanle(number){

    if (number%2 === 0) {
        return "số chẵn"
    }

        if (number%2 !== 0) {
        return "số lẻ"
    }
  }
   console.log(kiemtrasochanle(1));

    console.log(kiemtrasochanle(100));
    console.log(kiemtrasochanle(55));

//----Hàm không có time số----------------
function xinchao(){
     console.log("xinchào");
     console.log("xinchào");
     console.log("xinchào");
}

xinchao();
xinchao();