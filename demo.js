// document.writeln("Hello, ES6 Module!");

const { use } = require("react")

// var is function scoped and can be reassigned , modified
// let is block scoped and can be reassigned 
// const is block scoped and cannot be reassigned
// objects stores key value pairs and are mutable , even if declared with const , their properties can be modified
// class contains properties and methods , blue print for creating objects

// const student = {
//     name: "John",
//     age: 22,
//     course: "Computer Science",
//     greet : function(){
//         console.log("Hello, " + this.name)
//     }
// }
// student.greet() // Calling object method

// console.log(student.name) // Accessing object property
// student.name = "Doe" // Modifying object property
// console.log(student.name) // Accessing modified property

//store a user's age (the value may change later)
// var a = 20
// console.log(a)

//store value of pI
// const PI = 3.14
// console.log(PI)

//Loop counter variable
// for(let i = 0 ; i < 5 ; i++){
//     console.log(i)
// }

//lexical scope this order example
// let a = 5 
// function outer(){
//     let b= 10
//     function inner(){
//         let c= 15;
//         console.log(a,b,c)
//     }
//     inner()
// }
// outer()

// let n = 7;
// for(let i = 0 ; i <n ; i++){
//     if(n%i == 0){
//         console.log("Not prime");
//         break;
//     }
//     else{
//         console.log("Prime");
//         break;
//     }
// }

// const student={
//    name : ["John", "Doe"],
//    marks : [85, 90],
// }
// Template Literals 
// insert variables into string easily 
// write multi line strings , avoid complex string concatination (+) 


// let msg = `hello my name is
// Priyanshu Tewatiya`
// console.log(msg)

// let name = "Priyanshu"
// let lname = "Tewatiya"

// console.log(`My name is ${name} ${lname}`)

// const add = function(a,b){
//       return a + b
// }
// console.log(`The sum of 5 and 3 is ${add(5,3)}`)

// Arrow Functions  =>  not use Function keyword
// shorter syntax
// lexically binds this value     , implict return for single expression

// let add = (a,b) => a + b
// console.log(add(5,1))

// let a = 9
// let b = 10
// console.log(`the sum of ${a} and ${b} is ${a+b}`)

   // const obj = {
   //    name : "Priyanshu",
   //    age : 21,
   //    greet : function(){
   //       console.log("My name is ",this.name)
   //    }
   // }
// obj.greet()
// console.log(this)

// 'use strict'
//not use `this` keyword in functions use only in objects

// function abc(){
//    let a = 10
//    console.log(a)
// }
// abc()

// let add = (a,b) =>({name : "Priyanshu"})            Arrow functions doesn't  have their own this but uses parent this
// console.log(add(1,2))

// const obj = {
//    name : "Priyanshu",
//    Normal : function(){
//       console.log("Normal ", this.name)
//    },
//    Arrow : () =>{
//       console.log("Normal ", this.name)
//    }
// }
// obj.Normal()
// obj.Arrow()    =  undefined


// Lexical scope of this
// const obj = {
//    name :"Priyanshu",
//    show : function(){
//       const arrow = ()=>{
//                console.log(this.name)
//       }
//       arrow()
//    }
// }
// obj.show()

// const add = (a,b)=>{
//    console.log(a+b)
// }
// const sub = (a,b)=>{
//    console.log(a-b)
// }
// const mul = (a,b)=>{
//    console.log(a*b)
// }
// const div = (a,b)=>{
//    console.log(a/b)
// }
// add(9,7)


//Object and array destructureing

// const user = {
//    firstname : "Priyanshu",
//    lastName : "Tewatiya",
//    address : {
//       city : "Meerut",
//       countary : "India"
//    }
// }
// let a = user.firstname
// console.log(a)

// let {firstname , lastName , address:{city , country}} = user
// console.log(firstname , lastName)

//aliasing let {firstname : fn , lastName : ln , address: {city , country}} = user
//console.log(fn , ln)

// let number = [2,3,4,5,6]
// let[,b,c,d] = number

// console.log(c)
// console.log(b)

// const student = {
//    name : "Priyanshu",
//  age : 20,
//  city : "Meerut"
// }
// function show({name , age , city}){
//    console.log("Name : " , name);
//    console.log("Age : ", age);
//    console.log("City : ", city)
// }
// show(student)

// const student = {
//    id : 10,
//    name : "Priyanshu",
//    course : "B.Tech",
//    address : {
//       city : "Meerut",
//       country : "India"
//    },
//    marks : [90,89,87,89],
//    status :"Confirmed"
// }
// function displayData({id , name , course , address : {city , country},marks}){
//    for(let i = 0 ; i < marks.length; i++){
//       var sum=0
//       sum += marks[i]
//    }
//    var avg = sum/marks.length
//    if(avg  >= 80 & student.status == "Confirmed"){
//       console.log("Eligible for Merit scholarship")
//    }
//    else{
//       console.log("Regular Admission")
//    }
//    console.log("Id : ",id)
//    console.log("Name : ",name)
//    console.log("Course : ",course)
//    console.log("Address : ", student.address.city)
//    console.log("Country : ",student.address.country)
//    console.log("Marks : ", marks)
// }
// displayData(student) 

   let arr = [ 5,3,5,6,8,9]
   let sum = 0;
   for(let i = 0 ; i < arr.length ; i++){
      if(arr[i] % 2 === 0){
         console.log(arr[i])
         sum += (arr[i] * arr[i])
      }
   }
console.log(sum);