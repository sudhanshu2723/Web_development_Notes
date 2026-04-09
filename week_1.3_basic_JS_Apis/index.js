let str="hello world world  ";


console.log("the length is "+str.length);

// returns fist occurance
console.log(str.indexOf("world"));

// to get last occurance
console.log(str.lastIndexOf("world"));
// index start to end-1
console.log(str.slice(1,5));
// index start to start+len-1
console.log(str.substr(2,5));

console.log(str.replace("world","target"));

console.log(str.split('h'))

console.log(str.trim());

console.log(str.toUpperCase());

console.log(str.toLowerCase());

console.log(parseInt("456"));
console.log(parseInt("456,45"));
console.log(parseInt("456ps"));
console.log(parseInt("as456ps"));

console.log(parseFloat("456"));
console.log(parseFloat("456,45"));
console.log(parseFloat("456ps"));
console.log(parseFloat("aa456ps"));

let arr=[3,5,6,7,8];
arr.push(45);
arr.pop();
arr.shift();
arr.unshift(4);
console.log(arr)
let arr2=[4,6,7];
console.log(arr.concat(arr2))

arr.forEach((val)=>{
    console.log(val);
})
// classes
class Animal{
    constructor(name,legCount){
        this.name=name;
        this.legCount=legCount
    }
     speak(){
        console.log("the name is "+this.name+" the legCOunt is "+this.legCount)
    }
    static info(){
        console.log("this is animal class")
    }
};
let dog=new Animal("tommy",4);
console.log(dog.legCount)
dog.speak()
// Animal.info(); sttaic function belongs to class rether than object

const currentDate=new Date();
console.log(currentDate.getTime())
let sum=0;
for(let i=0; i<=1000000000; i++)sum+=i;
const afterTime=new Date();
console.log(afterTime.getTime());
console.log(afterTime.getTime()-currentDate.getTime())


// JSON ->Javascript object notation
const users={
    'name':"harkirat",
    'age':23
}
console.log(users.name)
console.log(users["name"])

const users2='{"name":"Harkirat","age":45}'
console.log(users2)

console.log(JSON.parse(users2))
console.log(JSON.stringify(users))

console.log(Math.random())
console.log(Math.floor())  