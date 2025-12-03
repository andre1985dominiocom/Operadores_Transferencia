import fabrica from 'prompt-sync';

// Llamar el prompt para habilitar la entrada de datos
const prompt = fabrica();

// Definir las constantes
const produccionPorHora = 250;
const horasTrabajadas = 8;
const capacidadCaja = 12;

// Calcular el total de piezas fabricadas
let totalPiezas = produccionPorHora * horasTrabajadas;

// Calcular cuántas cajas se llenan y las piezas sobrantes
let cajasLlenas = Math.floor(totalPiezas / capacidadCaja);
let piezasSobrantes = totalPiezas % capacidadCaja;

// Mostrar los resultados
console.log("Total de piezas fabricadas: " + totalPiezas);
console.log("Cajas llenas: " + cajasLlenas);
console.log("Piezas sobrantes: " + piezasSobrantes);