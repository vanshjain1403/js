arr3 = [4,"Vansh",true,5.6];
console.log(arr3);
console.log(typeof arr3);

//forloop
for(let i=0; i<arr3.length; i++){
    console.log(arr3[i]);
}

//forof loop
for(let element of arr3){
    console.log(element);
}


//foreach loop
arr3.forEach((ele,i,arr3) => {
    console.log(ele,i,arr3);   
});

twodarr =[[1,2,3],[4,5,9,4,5,6],[7,8,4,4,5,6,9]];
console.log(twodarr);
console.log(twodarr[1][2]);

let newArr = [1,4,6];
console.log(newArr);
newArr = "Hello"; // This is valid because newArr is declared with let
console.log(newArr);

const a = 7;
console.log(a);
a = 6;
console.log(a); // This will cause an error because a is a constant



const arr = [2,8,3,3];
arr.push(5);
console.log(arr);
arr[0] = 10;
console.log(arr);
arr = 5; // This will cause an error because arr is a constant
console.log(arr);

