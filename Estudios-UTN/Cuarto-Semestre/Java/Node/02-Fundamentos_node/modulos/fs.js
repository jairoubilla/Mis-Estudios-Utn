const fs = require('fs');

// Primero leemos el archivo.txt
function leer(ruta, cb) {
    fs.readFile(ruta, (err, data) => {
        cb(data.toString());
    })
}

// Segundo escribimos en el archivo.txt creandolo
function escribir(ruta, contenido) {
    fs.writeFile(ruta, contenido, function(err) {
        if (err) {
            console.log('No se ha podido escribir', err);
        } else {
            console.log('Se ha escrito correctamente');
        }
    })
}

// Tercero eliminamos el archivo1.txt
function borrar(ruta, cb) {
    fs.unlink(ruta, cb); // Elimina de manera asincrona
}

borrar(`${__dirname}/archivo1.txt`, console.log); // Sintaxis ES6
//escribir(`${__dirname}/archivo1.txt`, 'Soy un nuevo archivo', console.log); // Sintaxis ES6
//leer(`${__dirname}/archivo.txt`,console.log); // Sintaxis ES6