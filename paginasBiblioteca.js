function totalPaginas(biblioteca) {
    let total = 0;
    
    biblioteca.libros.forEach(libro => {
        total += libro.paginas;
        console.log(`${libro.titulo}: ${libro.paginas} páginas`);
    });
    
    return total;
}

// Prueba
console.log("\n=== EJERCICIO 8: BIBLIOTECA ===");
let biblioteca = {
    nombre: "Biblioteca Central",
    libros: [
        {titulo: "JavaScript", paginas: 300},
        {titulo: "Python", paginas: 250},
        {titulo: "HTML/CSS", paginas: 200}
    ]
};
console.log(`Total páginas: ${totalPaginas(biblioteca)}`); // 750