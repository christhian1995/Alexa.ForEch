function promedioEstudiantes(estudiantes) {
    estudiantes.forEach(estudiante => {
        let suma = 0;
        
        estudiante.notas.forEach(nota => {
            suma += nota;
        });
        
        let promedio = suma / estudiante.notas.length;
        console.log(`${estudiante.nombre} - Promedio: ${promedio.toFixed(2)}`);
    });
}

// Prueba
console.log("\n=== EJERCICIO 6: PROMEDIO ESTUDIANTES ===");
let estudiantes = [
    {nombre: "Ana", notas: [4, 5, 3]},
    {nombre: "Luis", notas: [3, 2, 4]},
    {nombre: "Carla", notas: [5, 5, 5]}
];
promedioEstudiantes(estudiantes);