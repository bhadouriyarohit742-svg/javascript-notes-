// const a  = ["Rohit",1,"Vanshika","Falguni", 2] => This is elmement
// console.log(typeof(a));
// IMP In Fuiture Programing
// const fruits = []
// fruits.push("banana", "apple", "peach","Orange", "Guavaa", "Lichi","Angoor");
// console.log(fruits[3]);
// console.log(fruits);

// console.log([...fruits.keys()]);  Ye Apko Indexing deta h 
// console.log([...fruits.values()]);  Ye Apko Values deta h 
// console.log([...fruits.entries()]);


// let studentName1 = "Rohit"
// let studentName2  = "Aniket"
// let classRoom1 = ["Aniket", "Shaloni","Rohit","Tanshika","Shivam", "Abhishek","Aryan", 1,2 ,23]
// let classRoom2 = []
// classRoom2.push("Rohit")
// console.log(classRoom1);
// console.log(classRoom2);
// console.log(classRoom1.indexOf("Aniket"));
// console.log(classRoom1.length);
// let groceryList = ["Milk","Eggs","Bread","Fruits","Butter"]
// let elctronicsItems = new Array("Phone","Laptop","Headphones", "Charger")
// let wishlist = []
// wishlist[0] = "Milk"
// wishlist[1]  = "Charger"
// console.log(wishlist);
// let monthlyGoals = ["Gyms",,"Study",,"Save Money"]

// monthlyGoals[1] = "Sab Mumkin hai"
// monthlyGoals[3] = "Hum Kanrbgey"
// console.log(monthlyGoals);
// let someString = "I love Ny Self"
// let words = someString.split(" ")
// console.log(words);


let busPassenger = ["Rahul","Priya","Amit", "Sneha","Karan"]
// let busPassenger = new Array("Rahul","Priya","Amit", "Sneha","Karan")
console.log("Total Passengers:" + busPassenger.length);   // First method
console.log("Total:" + busPassenger[busPassenger.length-1]);

busPassenger[1] = "Sonam"
// console.log("updatepassenger:" + busPassenger);
// console.log("is the array:" + Array.isArray(busPassenger));
// console.log(typeof busPassenger);
// Imp: typeoff arrya gives object
// Use Array.isArray() to check properly
let attendance = ["true", false, "true", "false"]
// true = present and false = absent
// string mein false = true 

function calculateAttendance(attendanceArray){
    let present = 0
    let total = attendanceArray.length
    for(let i =0; i < total; i++ ){
        if(attendanceArray[i]){
            present++
        }
    }
    let precentage = (present/total)*100
    return precentage.toFixed(2) + "%"
}
console.log("Attend:" + calculateAttendance(attendance));




const orders = ["pizaa","birger","pasta"]
orders.push("Sandwich")
console.log(orders);
orders.unshift("Salad")
console.log(orders);
console.log("is nPizza oRdederd:" + orders.includes("pizaa"));
orders.pop()
console.log(orders);
orders.shift()
console.log(orders);


// 
console.log("-".repeat(50));
const studentClass1 = ["Rohit age:50"]

console.log(studentClass1[0]);




































