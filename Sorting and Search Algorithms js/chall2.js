
// function palindrome(str) {
//     const reversed = str.split('').reverse().join('')

//     if (str === reversed){
//         return true
//     }
//     return false
// }

// console.log(palindrome("codingmoney"))
 
// function capitalize(str){
//      const words = str.split(' ')
//      const result = []
//      for(let word of words){
//         result.push(word[0]+ word.slice(1))
//      }

//      return result
// }



// console.log(capitalize("this is jamal from conding money"))

function search(arr, x) {
   const n = arr.length;


   for(let i = 0; i < n;i++)
      if (arr[i] == x)
       return i;
return -1;
  
}

let arr = [2,3,4,10,40];
let x =40;

let result = search(arr, x);
(result == -1)
?console.log("Element is not present in array")
:console.log("Element is present in the index "+ result);