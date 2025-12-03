import actividades from 'prompt-sync';

// Llamar el prompt para habilitar la entrada de datos
const prompt = actividades();

// Definir los segundos de actividad física
const segundosActividad = 7200;

// Realizar las conversiones
let minutosActividad = segundosActividad / 60;
let horasActividad = minutosActividad / 60;
let diasActividad = horasActividad / 24;

// Mostrar los resultados
console.log("Actividad física en minutos: " + minutosActividad + " minutos");
console.log("Actividad física en horas: " + horasActividad + " horas");
console.log("Actividad física en días: " + diasActividad + " días");