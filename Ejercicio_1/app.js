import viaje from 'prompt-sync';

// Llamar el prompt para habilitar la entrada de datos
const prompt = viaje();

// Definir los costos y aportes
const transporte = 120000;
const alojamiento = 200000;
const alimentacion = 150000;
const numeroPersonas = 4;
const aportePorPersona = 130000;

// Calcular costos totales y por persona
let costoTotal = transporte + alojamiento + alimentacion;
let costoPorPersona = costoTotal / numeroPersonas;
let sobrantePorPersona = aportePorPersona - costoPorPersona;

// Mostrar los resultados
console.log("Costo total del viaje: $" + costoTotal);
console.log("Cada persona debe pagar: $" + costoPorPersona);
console.log("Sobrante por persona: $" + sobrantePorPersona);