function contarPares(matriz) {
    let contador = 0;
    
    matriz.forEach(fila => {
        fila.forEach(numero => {
            if (numero % 2 === 0) {
                contador++;
            }
        });
    });
    
    return contador;
}

// Prueba
console.log("\n=== EJERCICIO 7: CONTAR PARES ===");
let matriz3 = [[1,2,3], [4,5,6], [7,8,9]];
console.log("Matriz:", matriz3);
console.log("Números pares:", contarPares(matriz3)); // 4 (2,4,6,8)