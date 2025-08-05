function sayHello()
{
    console.log("Hello World");
}
sayHello();  // calling function

function counting(){
    for (let i = 1; i <= 10; i++)
    {
        console.log(i);
    
    }
}
console.log(counting());

function printNum(num){
    console.log(num);
}
printNum(10);

// return function
function getSum(a,b,c)
{
    let sum = a + b + c;
    return sum;

    // after return everything is unreachable
}
console.log(getSum(10,20,30));

const addition = function(a,b)
{
    return a+b;
}
console.log(addition(10,20));

// arrow function

let getExp = (x,y) =>
{
    return x**y;
}
console.log(getExp(2,3));