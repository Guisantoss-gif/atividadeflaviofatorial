let num = +prompt("Qual é o numero que vc quer fazer uma fatorial?"); 
let resultado = 1; 
for (let i = num; i >= 1; i--) {
    resultado *= i; 
}
document.write(resultado); 
