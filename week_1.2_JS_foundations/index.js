//  source code is present by the developer
// Users download the binary executable code (0s ans 1s)
// this binary code is present in SSD
// when the user opens the applcation this binary file goes to RAM
// And this binary file is executed by the CPU
console.log("hello world");
// JS is an interpreted language->line by line execution takes place
// only hello world will be printed
// console.log(a);

// Js is dynamic language
// bad for big codebases->causes run time errors
let num=45;
num="ehllo";
// JS is single threaded language-> can use a single core of machine at a time

let firstName="sudhanshu";
let lastName="pandey";
console.log("the firstName is "+firstName+" the lastName is "+lastName);
let gender="male";
if(gender==="male"){
    console.log("you are a male");
}else{
    console.log("you are a female");
}
// for(let i=0; i<=1000; i++){
//     console.log(i);
// }
let num1=45;
num1=56;
var num2=44; // Not used nowards due to large number of drawbacks 
const num3=56;
// num3=34; cannot change the value in case of const

let arr=[34,56,23,11,56];
for(let i=0; i<arr.length; i++){
    if((arr[i]&1)==0)console.log(arr[i]);
}
let maxi=-Math.min();

for(let i=0; i<arr.length; i++){
    maxi=Math.max(maxi,arr[i]);
}
console.log(maxi);
let allUsers=[
    {
        firstName:"sudhanshu",
        lastName:"pandey",
        others:{
            gender:"Male"
        }
    },
    {
        firstName:"aditi",
        lastName:"pandey",
        others:{
            gender:"female"
        }
    },
    {
        firstName:"ansh",
        lastName:"sharma",
        others:{
            gender:"Male"
        }
    }
]
for(let i=0; i<allUsers.length; i++){
    if(allUsers[i].others.gender==="Male")
        console.log(allUsers[i]["firstName"]);
}

let start=0;
let end=arr.length-1;
while(start<=end){
    let temp=arr[start];
    arr[start]=arr[end];
    arr[end]=temp;
    start++; end--;
}
console.log(arr);

//  == ->only the value is compared 5=='5' true
// === ->value and type both are compared 5==='5' false


function findSum(a,b){
    return a+b;
}
console.log(findSum(4,5));

function displayResult(firstName){
    console.log("the firstName is "+firstName);
}
displayResult("sudhanshu");

// callback->taking a function as an argument to another function
function displayPassiveSum(a,b,callback){
    console.log("the sum was "+callback(a,b));
}
displayPassiveSum(3,8,findSum);

function calculator(calculationToPerform,a,b){
    console.log("the calculator value is "+calculationToPerform(a,b));
}
function findMult(a,b){
    return a*b;
}

calculator(findMult,3,4);
calculator(findSum,5,6);

setTimeout(()=>{
    console.log("hello")
},1000);

let counter=30;
// let counterInterval=setInterval(()=>{
//     console.log(counter);
//     counter--;
//     if(counter<0)clearInterval(counterInterval);
// },1000);

let initialTime=Date.now();
console.log(initialTime)
setTimeout(()=>{
    let finalTime=Date.now();
    console.log("the difference is "+(finalTime-initialTime));
},1000);

let sec=0;
let min=0;
let hr=0;
setInterval(()=>{
    if(sec>=60){
        sec=0; min++;
    }
    if(min>=60){
        min=0; hr++;
    }
    if(hr>=24){
        hr=0;
    }
    console.log("the time is "+hr+":"+min+":"+sec);
    sec++;
},1)
