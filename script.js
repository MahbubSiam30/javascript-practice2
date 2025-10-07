let arr = [12,14,15,16,17,29];

console.log(arr);

// array length 
console.log(arr.length);



// check Specific item

console.log(arr.at(4));


// push method
arr.push(174);
console.log("add item in end",arr);
 

// pop method 

arr.pop();
console.log("remove item fron end",arr);


// unshift method

 arr.unshift(543);
console.log("add item in start",arr);


//shift method 

arr.shift();
console.log("remove item fron start",arr);

 

// concat

let arr1 = ["mahbub","Alam","Siam"];
let arr2 = ["Emran","Emon","Shuvo"];
let arr3 = ["sjka","hakjh","euhjfd"];
let arr4 = arr1.concat(arr2,arr3);



// console.log(arr1.copyWithin(0,2));

// foreach loop using array


let friends = ["Siam","Emran","Naim","Nabil","Sazid"];

friends.forEach((frnd, index) => {
    console.log(`My friend name is ${frnd}.His index Number is ${index}`);
    
})

// array Mapping

let food = ["barger","fizza","kabab","biriyani"];
let eat = food.map((f) => {
    console.log(f);
    
})

let numbers = [1,2,3,40,321,23,26,64];
let num =numbers.map(n => n+2);
console.log(num);



// filter 

let numbr = [2,4,7,8,90,33,25,32,34];

let even = numbr.filter((number) => {
    return number % 2 == 0;
})
console.log("This is even number",even);

let odd = numbr.filter((number) =>{
    return number % 2 != 0;
})
console.log("This is odd number",odd);




// reduce array 

let ch = ["a","b","c","d"];
let word = ch.reduce((a,b) => a+b)
console.log(word);




// slice and splice 

let xyz = [90,23,289,498,46];
console.log('only remove items',xyz.slice(3));





let abcd = [12,13,14,16,24,26];
abcd.splice(2,1,99,87,66);
console.log("remove items and also add items",abcd);





