const prompt = require("prompt-sync")();

let str = prompt(("enter how many: "))
 
 
for (let i = 1; i < str; i++){
    console.log(" ".repeat(str-i)+"*".repeat((i*2)-1))
}