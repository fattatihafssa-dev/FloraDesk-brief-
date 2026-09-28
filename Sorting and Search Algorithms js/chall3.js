

// for (let i = 1; i <= 10; i++){
//     console.log('outer loop:'+ i);
//     for (let j = 1; j <= 5; j++){
//         console.log('inner loop' + j);
//         for(let l =1; l <= 3; l++){
//             console.log('inner inner loop'+ j)
//         }
//     }
// }

// const airplanes =[
//     ['777','dc-10','bom,badier'],
//     ['learjet','g6','gulfstream']
// ];

// for (let i = 0; i < airplanes.length; i++){
//     let row = airplanes[i];
//     for(let j= 0; j< row.length; j++){
//         console.log(airplanes[j])
//     }
// }

//  const  rockData= {
//     name:'Absestos',
//     type: 'Siliccat Minerals',
//     color: 'green'
//  }
// for (let pop in rockData){
//     console.log(rockData[pop])
// }

function bubbleSort(arr){
    let swapped
    do{
        swapped = false
for (let i = 0; i < arr.length -1; i++){
    if(arr[i]< arr[i+1]){
    let temp = arr[i]
    arr[i] = arr[i+1]
    arr[i+1]= temp
    swapped = true
    }
}
}while(swapped)
}

const arr = [8, 20, 2, 4,6]

bubbleSort(arr)
console.log(arr)