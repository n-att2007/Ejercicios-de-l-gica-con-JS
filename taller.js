// taller.js – Ejercicios cortos en JavaScript
// Cada ejercicio está envuelto para que, incluso si falla uno,
// el resto siga imprimiendo sus console.log en la terminal.

console.group("1. Tipos de Variables (var, let, const)");

// 1.1 Declara y reasigna con var
console.group("1.1 var");
try {
  var nombre = "Natalia";
  console.log("Antes:", nombre);
  // Reasignación
  nombre = "Mike";
  console.log("Después:", nombre);
} catch (err) {
  console.warn("1.1 error:", err.message);
}
console.groupEnd();

// 1.2 Intento con const
console.group("1.2 const");
try {
  const constanteNombre = "Natalia";
  constanteNombre = "Mike"; // Esto causará un error, ya que const crea una referencia inmutable; no se puede cambiar su valor ni redeclararla en el mismo ámbito.
  console.log("Después:", constanteNombre);
} catch (err) {
  console.warn("1.2 error:", err.message);
}
console.groupEnd();

// 1.3 let dentro de un bloque
console.group("1.3 let en bloque");
try {
  if (false) {
    let edad = 33; // Esta variable solo existe dentro de este bloque
  }
  console.log("Edad fuera del bloque:", edad); // Esto causará un error, ya que 'edad' no está definida fuera del bloque if, el bloque nunca se ejecuta.
} catch (err) {
  console.warn("1.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();


console.group("2. Tipos de Datos (Primitivos y Complejos)");

// 2.1 Primitivos
console.group("2.1 Primitivos");
try {
  const miString    = "Hola, soy Natalia";
  const miNumber    = 55;
  const miBoolean   = true;
  const miNull      = null;
  let   miUndefined; // Declarada pero no inicializada

  console.log("string:", typeof miString);
  console.log("number:", typeof miNumber);
  console.log("boolean:", typeof miBoolean);
  console.log("null:", typeof miNull);       
  console.log("undefined:", typeof miUndefined);
} catch (err) {
  console.warn("2.1 error:", err.message);
}
console.groupEnd();

// 2.2 Objeto y array
console.group("2.2 Objeto y Array");
try {
  const persona = { nombre: "Natalia", edad: 17 };
  const hobbies = ["Leer", "Bailar", "Programar"];

  console.log("persona es:", typeof persona); // typeof devuelve 'object' para objetos
  console.log("hobbies es:", typeof hobbies); // typeof devuelve 'object' para arrays también
  console.log("¿hobbies es Array?", Array.isArray(hobbies)); // Array.isArray() devuelve true si es un array
} catch (err) {
  console.warn("2.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("3. Conversión de Tipos (Implícita y Explícita)");

// 3.1 Implícita
console.group("3.1 Implícita");
try {
  const numero1 = 10;
  const numero2 = "5";

  console.log("10 + '5' =", numero1 + numero2); // "105" (el número 10 se convierte en string)
  console.log("10 * '5' =", numero1 * numero2); // 50 (el string "5" se convierte en número)
} catch (err) {
  console.warn("3.1 error:", err.message);
}
console.groupEnd();

// 3.2 Explícita
console.group("3.2 Explícita");
try {
  console.log("String(25):", String(25));
  console.log("Number('100'):", Number("100"));
  console.log("Boolean(''):", Boolean("")); // false, porque es una cadena vacía
  console.log("Boolean('hola'):", Boolean("hola")); // true, porque no es una cadena vacía
} catch (err) {
  console.warn("3.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("4. Operadores, Condicionales, Ciclos y Excepciones");

// 4.1 === vs ==
console.group("4.1 === vs ==");
try {
  console.log("10 === '10' →", 10 === "10"); // false (tipo y valor deben coincidir)
  console.log("10 ==  '10' →", 10 ==  "10"); // true (solo el valor debe coincidir)
} catch (err) {
  console.warn("4.1 error:", err.message);
}
console.groupEnd();

// 4.2 Par o impar
console.group("4.2 Par o impar");
try {
  const numero = 11;
  if (numero % 2 === 0) console.log(numero, "es par");
  else                console.log(numero, "es impar");
} catch (err) {
  console.warn("4.2 error:", err.message);
}
console.groupEnd();

// 4.3 Ciclo for del 1 al 5
console.group("4.3 for 1 a 5");
try {
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
} catch (err) {
  console.warn("4.3 error:", err.message);
}
console.groupEnd();

// 4.4 try…catch con throw
console.group("4.4 try…catch");
try {
  throw new Error("Este es un error.");
} catch (err) {
  console.log("Ocurrió un problema ☺.", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("5. Funciones y Arrow Functions");

// 5.1 Función tradicional
console.group("5.1 Función tradicional");
try {
  function multiplicar(a, b) {
    return a * b;
  }
  console.log("3 * 11 =", multiplicar(3, 11)); // 33
} catch (err) {
  console.warn("5.1 error:", err.message);
}
console.groupEnd();

// 5.2 Arrow function
console.group("5.2 Arrow function");
try {
  const multiplicarArrow = (a, b) => a * b;
  console.log("3 * 11 =", multiplicarArrow(3, 11)); // 33
} catch (err) {
  console.warn("5.2 error:", err.message);
}
console.groupEnd();

// 5.3 Arrow sin parámetros
console.group("5.3 Arrow sin parámetros");
try {
  const saludar = () => "¡Hola a todos!";
  console.log(saludar());
} catch (err) {
  console.warn("5.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("6. Scope y Contextos");

// 6.1 Scope global y local
console.group("6.1 Scope");
try {
  const variableGlobal = "Soy global";
  function testScope() {
    const variableLocal = "Soy local";
    console.log(variableGlobal); // Accede a la variable global
    console.log(variableLocal); // Accede a la variable local
  }

  testScope();
  console.log("Fuera de testScope →", variableGlobal); // Accede a la variable global
  console.log("Fuera de testScope →", variableLocal); // Error: variableLocal no está definida
} catch (err) {
  console.warn("6.1 error:", err.message);
}
console.groupEnd();

// 6.2 Contexto de this
console.group("6.2 this en objeto");
try {
  const coche = {
    marca: "Renault",
    mostrarMarca() {
      console.log("Marca del coche:", this.marca); // 'this' se refiere al objeto coche
    }
  };
  coche.mostrarMarca(); // "Marca del coche: Renault"
} catch (err) {
  console.warn("6.2 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("7. Arrays");

// 7.1 Mutables
console.group("7.1 Mutables");
try {
  const frutas = ["Manzana", "Banana"];
  console.log("Inicial:", frutas);
  frutas.push("Naranja"); // Agrega un elemento al final
  console.log("Después push:", frutas); // ["Manzana", "Banana", "Naranja"]
  frutas.pop(); // Elimina el último elemento
  console.log("Después pop:", frutas); // ["Manzana", "Banana"]
} catch (err) {
  console.warn("7.1 error:", err.message);
}
console.groupEnd();

// 7.2 Inmutables
console.group("7.2 Inmutables");
try {
  const numeros = [1, 2, 3];
  const dobles = numeros.map(n => n * 2); // Crea un nuevo array con los valores doblados
  const mayoresQueUno = numeros.filter(n => n > 1); // Crea un nuevo array con los valores mayores que 2

  console.log("Original:", numeros); // [1, 2, 3]
  console.log("Doblados:", dobles); // [2, 4, 6]
  console.log("Mayores que 1:", mayoresQueUno); // [2, 3]
} catch (err) {
  console.warn("7.2 error:", err.message);
}
console.groupEnd();

// 7.3 Iteración y búsqueda
console.group("7.3 Iteración y búsqueda");
try {
  const frutas = ["Manzana", "Banana", "Naranja"];
  frutas.forEach(f => console.log(f)); // Imprime cada fruta

  console.log("find('Banana'):", frutas.find(f => f === "Banana")); // "Banana"
  console.log("findIndex('Manzana'):", frutas.findIndex(f => f === "Manzana")); // 0
} catch (err) {
  console.warn("7.3 error:", err.message);
}
console.groupEnd();

console.groupEnd();



console.group("8. Objetos y Clases");

// 8.1 Métodos en objetos
console.group("8.1 Métodos en Objetos");
try {
  const libro = {
    titulo: "Wonderland Adventures",
    autor: "Natalia",
    mostrarInfo() {
      console.log(`${this.titulo} por ${this.autor}`);
    }
  };
  libro.mostrarInfo();
} catch (err) {
  console.warn("8.1 error:", err.message);
}
console.groupEnd();

class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}
const perro = new Animal("Firulais");
console.log(perro.saludar()); // "Hola, soy Firulais"

// 8.3 (Herencia):
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }

    describir() {
        return `${this.saludar()} y soy un ${this.raza}`;
    }
}
const miPerro = new Perro("Firulais", "Golden Retriever");
console.log(miPerro.describir()); // "Hola, soy Firulais y soy un Golden Retriever"