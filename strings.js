let a = "Vansh";
console.log(a);
console.log(typeof a, a.length, a[3]);

for(let i=0; i<a.length;i++){
    console.log(a[i]);
}
console.log(" ");
for(let char of a){
    console.log(char);
}

//foreach loop doesnt work for strings