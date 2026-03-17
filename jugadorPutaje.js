function mejorJugador(jugadores) {
    let mejor = null;
    let puntajeMaximo = 0;
    
    jugadores.forEach(jugador => {
        let puntajeTotal = 0;
        
        jugador.puntos.forEach(punto => {
            puntajeTotal += punto;
        });
        
        console.log(`${jugador.nombre}: ${puntajeTotal} puntos`);
        
        if (puntajeTotal > puntajeMaximo) {
            puntajeMaximo = puntajeTotal;
            mejor = jugador.nombre;
        }
    });
    
    console.log(`\n MEJOR JUGADOR: ${mejor} con ${puntajeMaximo} puntos`);
    return mejor;
}

// Prueba
console.log("\n=== EJERCICIO 9: MEJOR JUGADOR ===");
let jugadores = [
    {nombre: "Carlos", puntos: [10, 20, 30]},
    {nombre: "Maria", puntos: [15, 25, 10]},
    {nombre: "Juan", puntos: [20, 20, 20]}
];
mejorJugador(jugadores);