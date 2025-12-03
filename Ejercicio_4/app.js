import calificacion from 'prompt-sync';

// Llamar el prompt para habilitar la entrada de datos
const prompt = calificacion();

// Definir las notas como constantes
const nota1 = 4.5;
const nota2 = 3.8;
const nota3 = 2.9;
const nota4 = 4.0;

// Calcular la suma de las notas
let sumaNotas = nota1 + nota2 + nota3 + nota4;

// Calcular el promedio
let promedioNotas = sumaNotas / 4;

// Calcular el resultado de la expresión
let resultadoExpresion = (nota1 + nota2) * (nota3 + nota4) / 2;

// Mostrar los resultados
console.log("Suma de las notas: " + sumaNotas);
console.log("Promedio de las notas: " + promedioNotas);
console.log("Resultado de la expresión: " + resultadoExpresion);