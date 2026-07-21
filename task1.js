let man = ['akash','biplob','Hridoy'];
console.log(man);
// *************************task2*******************************************************
console.log(man.length);
// *************************task3**************************************************
console.log(man[0],man[2]);
// ******************************task4*********************************
 man[0] = ('prokash');
console.log(man);
// *******************************task5**************************************
man.push('Ajit doval');
console.log(man);
// ************************************task6**********************************
let pop = man.pop();
console.log(man);
console.log(pop);
// ********************************************task9*****************************
let include = man.includes('biplob');
console.log(include);
// *******************************task10**********************************
let position = man.indexOf('biplob');
console.log(position);

// ****************************************task11******************************
let fruits = ["Apple", "Banana", "Orange", "Mango"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
// **************************************task12******************************
let fruit = ["Apple", "Banana", "Orange", "Mango"];

let i = 0;

while (i < fruit.length) {
    console.log(fruit[i]);
    i++;
}
