
let element;

const Array=[13,18,17,20,29];

const A= Array.filter(Smaller) ;
console.log(A);
function Bigger( element){
if(element >= 18)
 return element;
}

function Smaller(element){
if(element < 18)
 return element;
}
