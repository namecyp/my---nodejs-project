//const fs = require("fs");


//Fs.readfile("./message","utf-8",(err) =>{
 //   if (err) throw err;
   // console.log(data);
//});


//var generateName = require('sillyname');
import generateName from"sillyname";
var sillyName = generateName();
console.log(`My name is ${sillyName},`);