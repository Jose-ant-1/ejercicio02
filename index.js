console.log('Happy developing ✨')
//
//
function controlarCargaDOM() {
    console.log("el documento ha cargado");
    console.log("el contenido del p:", document.querySelector("p").innerHTML)
}
document.addEventListener(type="DOMContentLoaded", controlarCargaDOM);
//
// lambda se escribe de la siguiente forma: () =>
//
//tomamos los 2 numeros a través de prompt
let entrada1 = prompt("Introduzca el primer numero");
let entrada2 = prompt("Introduzca el segundo numero");
//tomamos las entradas para que los mensajes se muestren en el html
//let suma = document.getElementById('suma');
//let resta = document.getElementById('resta');
//let producto = document.getElementById('producto');
//let division = document.getElementById('division');
//let mayor = document.getElementById('mayor');
//let menor = document.getElementById('menor');
//let igual = document.getElementById('igual');

const resultado = document.getElementById('resultado');

//pasamos los numeros a int
let num1 = parseInt(entrada1);
let num2 = parseInt(entrada2);
//hacemos las comparativas pertinentes
let mayorQue = num1 > num2;
let menorQue = num1 < num2;
let igualQue = num1 === num2;
//mostramos el resultado de la suma
console.log(`la suma de ${num1} y ${num2} es ${num1 + num2}`);
//suma.innerHTML = (`${num1} sumado con ${num2} da de resultado ${num1 + num2}\n`);
//mostramos el resultado de la resta
console.log(`la resta de ${num1} y ${num2} es ${num1 - num2}`);
//resta.innerHTML = (`${num1} restado con ${num2} da de resultado ${num1 - num2}\n`);
//mostramos el resultado del producot
console.log(`el producto de ${num1} y ${num2} es ${num1 * num2}`);
//producto.innerHTML = (`${num1} multiplicado con ${num2} da de resultado ${num1 * num2}\n`);
//mostramos el resultado de la division
console.log(`la division de ${num1} y ${num2} es ${num1 / num2}`);
//division.innerHTML = (`${num1} dividido con ${num2} da de resultado ${num1 /num2}\n`);
//mostramos si num1 es mayor que num2
console.log(`${num1} es mayor que ${num2}: ${mayorQue}`);
//mayor.innerHTML = (`${num1} es mayor que ${num2}: ${mayorQue}`);
//mosrtamos si num1 es menor que num2
console.log(`${num1} es menor que ${num2}: ${menorQue}`);
//menor.innerHTML = (`${num1} es menor que ${num2}: ${menorQue}`);
//mostramos si num1 es igual que num2
console.log(`${num1} es igual que ${num2}: ${igualQue}`);
//igual.innerHTML = (`${num1} es igual que ${num2}: ${igualQue}`);
resultado.innerHTML = (`
    la suma de ${num1} y ${num2} da de resultado ${num1 + num2}<br>
    la resta de ${num1} y ${num2} da de resultado ${num1 - num2}<br>
    el producto de ${num1} y ${num2} da de resultado ${num1 * num2}<br>
    la division de ${num1} y ${num2} da de resultado ${num1 / num2}<br>
    ${num1} es mayor que ${num2}: ${mayorQue}<br>
    ${num1} es menor que ${num2}: ${menorQue}<br>
    ${num1} es igual que ${num2}: ${igualQue}<br>
    `);



