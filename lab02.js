// let letVariable = 10;
// var verVariable = 20;
// var constVariable = 30;


// function testScope1(){
//     let letVariable = 10;
//     var verVariable = 10;
//     {
//         let letVariable = 20;
//         var verVariable = 20;
//         alert(varVariable);
//     }

//     alert(verVariable)

//     alert(verVariable)

// }
// testScope1();

// Assigment + operator
// let operator1 = 10;
// let Operator2 = 20;
// let Operator3 = "30";
// let greetingMessage = "Hello";

// if(operator2 == operator3){
//     alert("Equl");

// }else{
//     alert("Not Equal")
// }

function greeting(Message){
    alert(Message);
}

// function sum(a,b){
//     return a + b;
// }

// greeting(greetingMessage)

function sum(){
    let op1 = document.getElementById("op1").Value;
    let op2 = document.getElementById("op2").Value;

    var op1Value = parseInt(op1);
    var op2Value = parseInt(op2);

    let resultElement = document.getElementById("result");
    resultElement.innerHTML = op1Value + op2Value;




}
