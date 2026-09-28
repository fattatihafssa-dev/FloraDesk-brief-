const etudaint = {
  firstname: 'Jane',
  lastname: 'Doe',
  note:[12,34,5,9,7]
 
};
console.log(`etudaint: ${etudaint.firstname} ${etudaint.lastname}`);
console.log("list de etudaint: "+ etudaint.note.join(","));

let somme =0;

for (let note of etudaint.note){
  somme += note;
}
let moyenne = somme / etudaint.note.length;
console.log(`Moyenne : ${moyenne}`);