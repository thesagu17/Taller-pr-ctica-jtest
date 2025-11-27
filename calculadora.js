function suma(a, b) {
 return a + b;
}
function resta(a, b) {
 return a - b;
}
function division(a, b) {
 if (b === 0) throw new Error("División por cero");
 return a / b;
}
function multiplicacion(a, b) {
 return a * b;
}
module.exports = { suma, resta, division, multiplicacion };
