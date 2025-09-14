/*
Debes desarrollar una función que genere un marco rectangular para una lista de
nombres o palabras. Cada palabra debe estar alineada a la izquierda dentro del
marco, y este debe adaptarse automáticamente al tamaño de la palabra más larga,
agregando un margen de 1 espacio a cada lado.

Reglas
1. La función recibirá un arreglo de cadenas de texto.
2. Cada palabra debe aparecer en una línea dentro del marco.
3. El marco se construye con el carácter * y debe tener un borde de un solo
   carácter de grosor.
4. La anchura del marco debe ajustarse a la palabra más larga más un espacio
   de margen a cada lado.
*/
function createFrame(palabras) {
    // Checamos que el arreglo no esté vacío
    if (palabras.length === 0) {
        console.log('El arreglo está vacío.');
        return;
    }

    // Longitud de la palabra más larga.
    let maximo = 0;

    // Con un foreach iteramos el arreglo.
    for (let palabra of palabras) {
        // Evaluamos si la longitud de la palabra es más grande que la actual.
        if (palabra.length > maximo) {
            maximo = palabra.length; // Actualizamos el máximo.
        }
    }

    // Imprimimos el borde superior. Usé la función repeat para repetir asteriscos.
    console.log('*'.repeat(maximo + 4));

    // Usamos un foreach para imprimir cada palabra.
    for (let palabra of palabras) {
        // Imprimimos la palabra y le ponemos espacios en blanco.
        // Los espacios los calculamos restándole la longitud de cada palabra al máximo.
        console.log(`* ${palabra + ' '.repeat(maximo - palabra.length)} *`);
    }

    // Repetimos el borde para la parte inferior.
    console.log('*'.repeat(maximo + 4));
}

// PRUEBAS
function probar(palabras) {
    createFrame(palabras);
    console.log('\n');
}

probar(["sol", "luna", "estrella", "mar", "cielo", "rio", "bosque"]);
probar(["gato", "perro", "conejo"]);
probar([]);
probar(["hoja", "roca", "fuego", "agua", "viento", "nube", "montaña", "rayo"]);
probar(["rojo", "azul", "verde"]);
probar(["nube", "nube", "nube", "nube"]);
probar(["tren", "avion", "barco", "coche"]);
probar(["pera", "manzana", "uva", "naranja", "sandia"]);
probar(["tigre", "leon", "elefante", "oso"]);
probar(["cafe", "te", "agua", "jugo", "leche", "cafe"]);
probar(["hola"]);
probar(["uno", "dos", "tres", "cuatro"]);
probar(["frio", "calor", "invierno", "verano"]);
probar(["estrella", "luz", "mar", "sol", "cielo"]);
probar(["oro", "plata", "bronce"]);
probar(["raton", "perro", "gato", "conejo", "caballo"]);
probar(["gris", "negro", "blanco"]);
probar(["pizza", "taco", "sushi", "hamburguesa", "ensalada", "pasta"]);
probar(["montaña", "rio", "valle", "bosque", "cascada", "laguna", "playa"]);