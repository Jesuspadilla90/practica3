// Ejercicio 1: Lanzamiento de dos dados
 function lanzarDados() {
   let dado1 = Math.floor(Math.random() * 6) + 1; // número aleatorio entre 1 y 6
    let dado2 = Math.floor(Math.random() * 6) + 1;
     let total = dado1 + dado2;

     console.log("Dado 1:", dado1);
     console.log("Dado 2:", dado2);
     console.log("Total:", total);
 }

// // Ejemplo de ejecución
 lanzarDados();

//ejercicio 2
 function operaciones(a, b) {
    console.log("Números:", a, ",", b);
     console.log("Suma:", a + b);
    console.log("Resta:", a - b);
    console.log("Multiplicación:", a * b);

    if (b !== 0) {
        console.log("División:", a / b);
    } else {
        console.log("División: No se puede dividir entre cero");
     }
 }

// // Ejemplo de ejecución
 operaciones(10, 5);
