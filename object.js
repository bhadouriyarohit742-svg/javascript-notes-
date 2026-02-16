// Single Ton Literal Object  cons user  = {}
// Constructor or Prototype  obejct.cerate{}
// 
// Literal Object  cons user  = {}
//  Object ke andar key value rkhte h 
// name: Rohit
// 1️⃣ Prototype object (common methods)
const userProto = {
rohitbhai() {
    console.log("Hello, my name is " + this.name + this.age);
  }
};

// 2️⃣ New object created using prototype
const user = Object.create(userProto);

// 3️⃣ Properties added to new object
user.name = "Rohit";
user.age = 22;

// 4️⃣ Method call (method prototype se aa raha hai)
user.rohitbhai();

// 5️⃣ Check prototype relationship
console.log(user.__proto__ === userProto); // true



console.log("-------" .repeat(50));

const user1 = {
    name: "Rohit",    // "name": "rohit"
    age: 25,
    email: "rohoit@midtree.com",
    lastLoginDays : ["Monday", "Tuesday"]

}
// console.log(user1.name);
// console.log(user1.lastLoginDays);
// console.log(typeof user1);
const student = {
  name: "Rahul",
  age: 20,
  course: "BTech",
   getDetails(){
    return `${this.name} - ${this.course}`
  }
 
}
// Object.freeze(student)

student.course = "MTech"
student.age = 29, 
student.name = "PapuLal" 
delete student.course
console.log(student.getDetails());

// nested object 
 const nested = {
  name : "IIT Mumbai",
  address:{
    city: "Mumbai",
    pincode: 4740014,

  //   getaddress(){
  //     return `${this.city} - ${this.pincode}`
  //   }
  // },
  // getname(){
  //   return `${this.name} - ${this.address.getaddress()}`
  },

   getname(){
    return `${this.name} - ${this.address.city} - ${this.address.pincode}` 
  }
 
 }

 console.log(nested.getname());
console.log("-------" .repeat(20));
function sum(x, y, z) {
  return x + y + z;
}

const cart = [100, 2000, 300];

console.log(sum(cart));


function sayhello(){
  console.log("Hello Rohit");
}
// sayhello agr funtion ke bad esa likha khi to to hum sirf use refeence de rhe h 
// sayhello() to ise execute kr rhe h 
sayhello()

addOne(3,9)
function addOne(a,b){
  console.log(a + b);
}



function addNumber(n1,n2){
 let result  = n1 + n2
 return result
//  console.log("Hello this side codage");
}
const finalAdding = addNumber(851,89.85)
// console.log("Result:" , finalAdding);
console.log("Result:" , Math.round(finalAdding));

console.log("Maxium:", Math.max(1001,59897,2658.79,12));    //Math.min


//  function flipkartCart(item1,item2,item3){
// return item1,item2,item3
// }
// console.log("Final:", flipkartCart(300,400,500));
function flipkartCart(...item){
  return item
}
console.log("Final:", flipkartCart(300+400+500))

