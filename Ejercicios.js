/*3. Crea una función esPar(num) que devuelva true si el número es par */
function esPar(num) {
    return num % 2 === 0;
}
/*4. Crea una función areaRectangulo(base, altura) que retorne el área  */
function areaRectangulo(base, altura) {
    return base * altura;
}
/*5. Crea una función esMultiplo(a, b) que indique si a es múltiplo de b  */
function esMultiplo(a, b) {
    return a % b === 0;
}
/*6. Crea una función mayorDeTres(a, b, c) que devuelva el mayor número  */
function mayorDeTres(a, b, c) {
    return Math.max(a, b, c);
}
/*7. Crea una función expresada promedio que reciba 3 notas y retorne su promedio  */
const promedio = function (n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
};
/*8. Crea una función expresada convertirAMayusculas que reciba un texto y lo devuelva en mayúsculas  */
const convertirAMayusculas = function (texto) {
    return texto.toUpperCase();
};
/*9. Crea una función expresada calcularDescuento(precio, porcentaje)  */
const calcularDescuento = function (precio, porcentaje) {
    return precio - (precio * porcentaje / 100);
};
/*10. Crea una función flecha saludo que reciba un nombre y devuelva un mensaje */
const saludoFlecha = (nombre) => `Hola, ${nombre}! Bienvenido.`;
/*11. Crea una función flecha esPositivo que indique si un número es mayor a 0  */
const esPositivo = (num) => num > 0;
/*12. Crea una función flecha componerTransformaciones que reciba dos funciones flecha de texto, y devuelva una nueva función 
flecha que aplique ambas en secuencia al texto ingresado. Para mayúsculas (convierte todo el parámetro en mayúsculas) y 
la otra agregarSigno (aumenta “!” al final del parámetro). console.log(transformar("hola")); // "HOLA!"  */
const mayusculas = (texto) => texto.toUpperCase();
const agregarSigno = (texto) => texto + "!";
const componerTransformaciones = (f1, f2) => (texto) => f2(f1(texto));
const transformar = componerTransformaciones(mayusculas, agregarSigno);
/*13. Crea una función procesarTexto que tenga una función interna limpiarEspacios y otra contarPalabras */
function procesarTexto(texto) {

    function limpiarEspacios(t) {
        return t.trim(); // elimina espacios al inicio y final
    }

    function contarPalabras(t) {
        const palabras = t.split(" ").filter(p => p !== "");
        return palabras.length;
    }

    const textoLimpio = limpiarEspacios(texto);
    const cantidad = contarPalabras(textoLimpio);

    console.log("Texto limpio:", textoLimpio);
    console.log("Cantidad de palabras:", cantidad);
}
/*14. Crea una función operacionesMatematicas() que internamente defina sumar, restar, multiplicar y dividir, sólo usando 
closures y funciones flecha  */
function operacionesMatematicas() {
    const sumar = (a, b) => a + b;
    const restar = (a, b) => a - b;
    const multiplicar = (a, b) => a * b;
    const dividir = (a, b) => b !== 0 ? a / b : "No se puede dividir entre 0";

    return { sumar, restar, multiplicar, dividir };
}
/*15. Crea una función crearContador() que guarde un valor inicial y devuelva funciones para incrementar() y resetear() */
function crearContador(valorInicial = 0) {
    let contador = valorInicial;

    return {
        incrementar: () => ++contador,
        resetear: () => (contador = valorInicial)
    };
}
/*16. Crea una función acumulador(valorInicial) que devuelva una función para sumar nuevos valores */
function acumulador(valorInicial = 0) {
    let total = valorInicial;

    return function (nuevoValor) {
        total += nuevoValor;
        return total;
    };
}
/*17. Crea la función saludo(nombre = "Amigo") que devuelva un mensaje  */
function saludo(nombre = "Amigo") {
    return `¡Hola, ${nombre}!`;
}
/*18. Crea una función media(...numeros) que calcule el promedio usando el operador rest */
function media(...numeros) {
    const suma = numeros.reduce((acum, n) => acum + n, 0);

    if (numeros.length > 0) {
        return suma / numeros.length;
    } else {
        return 0;
    }
}
/*19. Crea mostrarDatos(nombre, edad, ...hobbies) que muestre todos los datos */
function mostrarDatos(nombre, edad, ...hobbies) {
    console.log(`Nombre: ${nombre}`);
    console.log(`Edad: ${edad}`);
    console.log(`Hobbies: ${hobbies.join(", ")}`);
}
/*20. Crea una función ejecutarOperacion(fn, x, y) donde fn sea una función aritmética  */
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if (b === 0) {
        return "No se puede dividir entre 0";
    } else {
        return a / b;
    }
};
function ejecutarOperacion(fn, x, y) {
    return fn(x, y);
}
/*21. Crea una función filtrarArreglo(arr, callback) que devuelva los elementos que cumplan la condición del callback  */
function filtrarArreglo(arr, callback) {
    const resultado = [];
    for (let elemento of arr) {
        if (callback(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}
/*Un ejemplo */
const numeros = [1, 2, 3, 4, 5, 6];
/*22. Simula una función descargarArchivo(url, callback) que muestre "Descargando..." y luego llame al callback para mostrar 
"Descarga completa de [url]"  */
function descargarArchivo(url, callback) {
    console.log("Descargando...");
    setTimeout(() => {
        callback(url);
    }, 2000); // 2 segundos
}
function mostrarDescargaCompleta(url) {
    console.log(`Descarga completa de ${url}`);
}

/*23. Recursividad pura — Potencia sin ** ni Math.pow() 
Crea una función recursiva potencia(base, exponente) que calcule base elevado a exponente solo con multiplicaciones y 
recursión. No uses bucles ni estructuras de datos.  */
function potencia(base, exponente) {
    if (exponente === 0) {
        return 1; // cualquier número elevado a 0 es 1
    } else {
        return base * potencia(base, exponente - 1);
    }
}
/*24. Generador de secuencia aritmética (con closure y estado interno) 
Crea una función crearSecuencia(inicio, paso) que devuelva otra función. 
Cada vez que se invoque la función interna, debe devolver el siguiente número de la secuencia aritmética, aumentando por 
el valor de paso. No uses arreglos ni objetos para almacenar los valores anteriores.  */
function crearSecuencia(inicio, paso) {
    let actual = inicio;

    return function () {
        const valor = actual;
        actual += paso;
        return valor;
    };
}