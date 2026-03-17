function sumarMatriz(matriz) {
    let sumaTotal = 0;
    
    matriz.forEach(fila => {
        fila.forEach(numero => {
            sumaTotal += numero;
        });
    });
    
    return sumaTotal;
}

// Prueba
console.log("\n=== EJERCICIO 2: SUMAR MATRIZ ===");
let matriz1 = [[1,2,3], [4,5,6], [7,8,9]];
console.log("Matriz:", matriz1);
console.log("Suma total:", sumarMatriz(matriz1)); // 45