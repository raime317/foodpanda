
// var username = "raima123";
// var myName = "raimaawan";
// var message ="Hello World"
// var student ="raima awan"
// var age = "17 years old"
// var university= "ssut"
// var pizza ="pizza\npizz\npiz\npi\np"
// var numchildren =2;
//  var partnerName ="ABc"
// var  geographiclocation ="USA"
// var jobTittle ="software developer"
// var email ="abc@xyz.com"
// var book ="A smarter way to learn javascript"
// var course ="mobile & cloud computing, module A"
// document.write("Yay! I can write HTML content through javascript");

// alert(username);
// alert(myName);
// alert(message);
// alert(student);
// alert(age);
// // alert(university);
// // alert(pizza);
// // alert("you will be a" + jobTittle + "in" +geographiclocation +",and married to" + partnerName + "with" +numchildren+ "kids.");
// // // alert( "my email address is"+email);
// // alert("I am trying to learn from the book '" + book + "'")





// //---task1:addition-----
// var num1 =13;
// var num2 = 9;
// var sum = num1 + num2;
// alert("sum of" + num1 + " and " + num2 + " is " +sum);


// //---task2:subtraction; multiplication; division; modulus-----
// alert("result of subtracting" + num2 + "from" + num1 + "is " + (num1 -num2))
// alert("result of multiplying" + num1 + "and" + num2 + "is " + (num1 *num2))
// alert("result of dividing" + num1 + "by" + num2 + "is " + (num1 /num2))
// alert("result of dividing" + num1 + "by" + num2 + "is " + (num1 %num2))


// //---task3: variable opreation-----

// var value;
// value = 3;
// value++;
// value += 7;
// value--;

// alert("value after variable declaration is " + value);
// alert("initial value:"+ value);
// alert("value after increament is " + value );
// alert("value after addition is" +value);
// alert("value after decrement is" + value);
// alert("the reminder is" +(value % 3))

// //---task4: movie tikets---

// var ticketprice = 600;
// var totalprice = 5;
// alert("total cost to buy " + totaltickets + "tickets to amovie is" + (ticketprice + totalprice) + "PKR")

// //---task5: multiplication table

// var tableof = 4;
// alert("multiplication table of " + tableof + "<br>")
// for (var i=1; i <= 10; i++){
//     alert(tableof + " x " +i + " = " + (tableof * i))
// }
// //---task6: temperature converter
// var calsius = 12;
// var fahranheit = calsisus *9 /5 + 32;
// alert(celsisus + "&deg;c is " + fahranheit + "&deg;f")

// var fahr = 68;
// var cel = (fahr - 32)* 5 /9;
// alert(fahr + "&deg;f is " + cel + "&deg;c")

// //--task7 :---shopping cart
// var priceItem1 =560;
// var priceItem2= 200;
// var qtyitem1 = 2;
//  var qtyitem2 =5; 
// var shipping =150;
// var totalcost = priceItem1 * qtyitem1 + qtyitem2 *qtyitem2 + shipping;
// alert("price  of item 1 is " + priceItem1);
// alert("quantity of item 1 is " + qtyitem2);
// alert("price  of item 2 is " + priceItem2);
// alert("quantity  of item 1 is " + qtyitem2);
// alert("<br> shipping charges " + shipping);
// alert("<br> total cost of your order is" + tptalcost + "PKR");

// //---task8 :--- marksheet---
// var totalmarks =1200;
// var marksobtained = 900;
// var percentage = (marksobtained / totalmarks) * 100;
// alert("total marks :" + totalmarks);
// alert("marks obtained:" + marksobtained);
// alert("percentage :" + percentage + "%")

// //-----task9:currency(signal expretion)

// var dollars = 10;
// var riyals = 25;
// var totalPKR = dollars * 104 + riyals  * 28;
// alert ("total currency in PKR : ")




// //---task9 :age calculator---
// var currentyear = 2015;
// var birthyear = 1992;
// var age1 = currentyear - birthyear-1;
// var age2 =currentyear - birthyear;
// alert("current year :" +currentyear);
// alert("birth year :" + birthyear);
// alert("<br> they")

// //-----task:11 calculator------
// var num1 = Number(prompt("enter your first number(6)"))
// var num2 = Number(prompt("enter your 2nd number(3)"))
// var opreation = prompt("operation :+ - * /");
// var result;
// if (opreation === "+") {
//     result = num1 + num2;
// }
// else if (opreation === "-") {
//     result = num1 - num2;
// }
// else if (opreation === "*") {
//     result = num1 * num2
// }
// else if (opreation === "/") {
//     if (num2 === 0){
// //         result = "not dividing by 0";
// //     }   
// // // } 
// // // alert("Result:" + result);
// // // console.log(num1, opreation, num2, "=", result);

// //Q9:marksheet-----
// function question9() {
//     var subject1 = parseInt(prompt("marks in subject 1"));
// var subject2 = parseInt(prompt("marks in subject 2"));
// var subject3 = parseInt(prompt("marks in subject 3"));
// var totalMarks =parseInt(prompt("Total marks"))

// var marksobtained = subject1 + subject2 + subject3;
//     var percentage = Math.round((marksobtained / totalmarks)*100)
//     var grade;
//     var remark;
//     if (percentage >= 80){
//         grade = "A-one";
//         remark = "Excellent";
//     } else if (percentage >=70){
//         grade = "A"
//         remark ="Good"
//     } else if (percentage >=60){
//         grade = "B"
//         remark = "you need to improve"
//     }
// document.write("<h2>Marks Sheet</h2>");
// document.write("total Marks :"+ totalMarks + "<br>");
// document.write("markSheet :"+ marksobtained + "<br>");
// document.write("percentage :"+ percentage + "%<br>");
// document.write("remarks :"+ grade );
// }


// function question23() {
//     var noun = prompt("please enter a noun")
//     var num = parseInt(prompt("please enter a number"))
//     if (num=== 1) {
//         alert(num + "" + noun);    
//     } else {
//         alert(num + "" + noun + "s");
//     }
// }

// function question22() {
//     var num = parseInt(prompt(" enter a number"))
//     if (num > 0) {
//         alert(num + "is a positive number");    
//     } else if (num < 0 ){
//         alert(num + "is a negative number ");
//     }else {
//         alert("zero is a neither positive nor negative ")
// }
// }

let num1 = 9;
if (num1 % 3 === 0) {
     console.log("number is divisible by 3")
} else {
     console.log("number is not divisible by 3")
} 


let num2 = 7;
if (num2 % 2 === 0) {
     console.log("number is even")
} else {
     console.log("number is odd")
} 

let age = 20;
if (age > 18) {
     console.log("old enough")
} else {
     console.log("Too young")
} 

let username = "Ali";
let myName = "ahmed"
if (username === myName) {
     console.log("welcome back," + myName + "! great to see you." );
} 

let num5 = 10;
switch (num5 % 3) {
     case 0:
     console.log("number is divisible by 3")
     break;
default:

     console.log("number is not divisible by 3")
} 

let ch = "g";
let code = ch.charCodeAt(0);
if (code >= 48 && code <= 57) {
     console.log("number");
}   else if (code >= 65 && code <= 90) {
console.log("uppercase letter");
} else if (code >= 97 && code <= 122) {
     console.log("lowercase letter");
} else {
     console.log("special character");
}

let  number1 = prompt("enter first number")
let number2 = prompt("enter second number");
let operator = prompt("+");
 switch (operator) {
     case "+":
          console.log(number1 + number2)
          break;
case "-":
          console.log(number1 - number2)
          break;
case "*":
          console.log(number1 * number2)
          break;
case "/":
          console.log(number1 % number2)
          break;
          default:

console.log("invalid operator");

 }



let time = 1500;
if (time >= 0 && code < 1200) {
     console.log("Good morning!");
}   else if (time >= 65 && time < 1700) {
 console.log("Good afternon!");
}   else if (time >= 1700 && time < 2100) {
     console.log("Good evening!");
}   else if (time >= 2100 && time <= 2359) {

     console.log("Good night!");
}   else {
      console.log("Invalid time")
}
const prompt= require("prompt-sync")
let year = Number(prompt("enter year"));
if ((year % 4 === 0 && year % 100 !== 0) || year % 400  === 0) {
console.log(year + "is a leap year");
} else {
     console.log(year + "is not a leap year");
}

