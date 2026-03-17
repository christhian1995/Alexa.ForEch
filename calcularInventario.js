function valorInventario(productos) {
    let valorTotal = 0;
    
    productos.forEach(producto => {
        let valorProducto = producto.precio * producto.stock;
        valorTotal += valorProducto;
        console.log(`${producto.nombre}: $${producto.precio} x ${producto.stock} = $${valorProducto}`);
    });
    
    return valorTotal;
}

// Prueba
console.log("\n=== EJERCICIO 4: INVENTARIO ===");
let productos = [
    {nombre: "Laptop", precio: 2000, stock: 5},
    {nombre: "Mouse", precio: 50, stock: 10},
    {nombre: "Teclado", precio: 100, stock: 8}
];
console.log("VALOR TOTAL: $" + valorInventario(productos)); // $11300