"use strict";
const tab1 = [1, 2, 3];
const tab2 = [...tab1, ' 4', '5'];
//le changement de tab2  n'impacke pas tab1
console.log(tab1);
//Tab2 a son tour va changer car c le copie et on travaille sur elle 
console.log(tab2);
