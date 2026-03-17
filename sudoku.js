function verificarFila(fila) {
    let encontrados = [];
    let esValida = true;
    
    fila.forEach(numero => {
        if (encontrados.includes(numero)) {
            esValida = false;
        }
        encontrados.push(numero);
    });
    
    return esValida;
}

// Pruebas
console.log(" EJERCICIO 1: SUDOKU");
console.log("[5,3,4,6,7,8,9,1,2]:", verificarFila([5,3,4,6,7,8,9,1,2])); // true
console.log("[5,3,4,6,7,8,9,1,1]:", verificarFila([5,3,4,6,7,8,9,1,1])); // false

