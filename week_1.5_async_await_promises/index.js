// function findSum(){
//     let ans=0;
//     for(let i=0; i<10000; i++)ans+=i;
//     console.log(ans);
// }

// setTimeout(findSum,1000);

// console.log("hello world")

const fs=require("fs");

// fs.readFile("a.txt","utf-8",(err,data)=>{
//     console.log(data);
// })
// console.log("written after reading from file")


// JS architecture
// Callback Stack -> Web API -> Callback Queue

// promises
function readData(){
    console.log("read Data called")
    const response=new Promise((resolve)=>{
        console.log("inside promise")
        fs.readFile('a.txt','utf-8',(err,data)=>{
            console.log("before reading file")
            resolve(data);
            console.log("after reading file")
        })
    })
    return response;
}
// function onDone(data){
//     console.log("onDone called")
//     console.log("This is the text : "+data);
//     console.log("onDone completed")
// }
// console.log("read Date called1")
// readData().then(onDone);
// console.log("end")


// readData().then((data)=>{
//     console.log(data);
// })



async function main(){
    const value= await readData();
    console.log("hello world");
    console.log(value);
}

main();
console.log("after main")