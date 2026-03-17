function buscarNumero(matriz, numeroBuscado) {
    let encontrado = false;
    
    matriz.forEach((fila, indiceFila) => {
        fila.forEach((numero, indiceColumna) => {
            if (numero === numeroBuscado) {
                console.log(`Número ${numeroBuscado} encontrado en Fila ${indiceFila}, Columna ${indiceColumna}`);
                encontrado = true;
            }
        });
    });
    
    if (!encontrado) {
        console.log(` Número ${numeroBuscado} no encontrado`);
    }
}

// Prueba
console.log("\n=== EJERCICIO 3: BUSCAR NÚMERO ===");
let matriz2 = [[1,2,3], [4,5,6], [7,8,9]];
buscarNumero(matriz2, 5); // Fila 1, Columna 1
buscarNumero(matriz2, 10); // No encontrado