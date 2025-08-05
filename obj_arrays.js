let obj = {
    name : "Manas",
    age : 21,
    height : 5.8,
    greet : function(){
        console.log("Hello");
    
    }
};
console.log(obj);
obj.greet();

// shallow copy and deep copy

let obj2 = obj; // shallow copy created

// Arrays >> collection of items

//making array using[]

let arr = [1,2,3,4,5];
let arr2 = [1, "manas", 2, 3, 4];
console.log(arr2);

// making array using array constructor

let arr3 = new Array(1,2,3,4,5);
console.log(arr3);

// array methods

// push, pop, shift, unshift, slice, splice, map, filter, reduce, sort, indexof, find

let arr4 = new Array(1,2,3,4,5);
arr4.push(6);
console.log(arr4);
arr4.pop();
console.log(arr4);

console.log(arr4.shift());
console.log(arr4);
arr4.unshift(0);
console.log(arr4);

// slice

let arr5 = new Array(1,2,3,4,5);
console.log(arr5.slice(2,4));

// splice >> use to change content in a array .. insert, replace, remove

let arr6 = new Array(1,2,3,4,5);
arr6.splice(1,2,"Manas");
arr6.splice(1,0,"Mashriba");
console.log(arr6);

// map

let arr7 = new Array(1,2,3,4,5);
let ansArr =
arr7.map((number => {
    return number*number;
}))

console.log(ansArr);

// filter

let arr8 = new Array(1,2,3,4,5);
let evenArr = arr8.filter((number) =>{
    if (number % 2 == 0)
        return true;
    else 
        return false;
})
console.log(evenArr);

let arr9 = new Array(1,"Manas",3,4,5);
let str = arr9.filter((value) =>{
    if (typeof(value)==="string")
        return true;
    else 
        return false;

});
console.log(str);


// reduce 

let arr10 = new Array(1,2,3,4,5);
let sum = arr10.reduce((acc, curr) =>{
    return acc+curr;

}, 0);
console.log(sum);


// sort

let arr11 = new Array(1,2,3,4,5);
arr11.sort();
console.log(arr11);
console.log(arr11.indexOf(3));

// find



// for each loop

let arr12 = new Array(1,2,3,4,5);
arr12.forEach((value) =>{
    console.log(value);
})

// array with function

let arr13 = new Array(1, 2, 3, 4, 5);

// function getSum(arr13) {
//     let sum = 0;
//     arr13.forEach(value => {
//         sum += value;
//     });
//     return sum;
// }

// console.log(getSum(arr13)); 

let getSum =(arr13) => {
    let sum = 0;
    arr13.forEach(value => {
        sum += value;
    });
    return sum;
}

console.log(getSum(arr13)); 