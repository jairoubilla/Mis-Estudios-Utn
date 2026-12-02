// this === global = true

// Mostrar algo en consola
//console.log();

// Mostrar un mensaje en forma de errror
//console.error();

// Ejecutar un código después de un intervalo de tiempo
//setTimeout(() => {});

// Ejecutar un código cada intervalo de tiempo
//setInterval(() => {});

// Dar prioridad de ejecución a una función asincronica
//setImmdiate(() => {});

//console.log(global);

let i = 0;
let intervalo = setInterval(() => {
    console.log('Hola');
    if (i === 3) {
        clearInterval(intervalo); // Detenemos la función setInterval
    }
    i++;
}, 1000);

setImmediate(() => {
    console.log('Saludo inmediato');
});

//require();

console.log(process); // Información del proceso actual
console.log(__dirname); // Ruta del directorio actual
console.log(__filename); // Ruta del archivo actual

global.miVariable = 'mi variable global';
console.log(miVariable); // Accedemos a la variable global sin necesidad de usar global.miVariable