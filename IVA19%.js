function calcularIVA(precios) {
    let preciosConIVA = [];
    
    precios.forEach(precio => {
        let precioConIVA = precio * 1.19;
        preciosConIVA.push(parseFloat(precioConIVA.toFixed(2)));
    });
    
    return preciosConIVA;
}

// Prueba
console.log("\n=== EJERCICIO 5: IVA ===");
let precios = [100, 200, 300];
console.log("Precios originales:", precios);
console.log("Con IVA (19%):", calcularIVA(precios)); // [119, 238, 357]