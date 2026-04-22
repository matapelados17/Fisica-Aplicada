function calcular(modo) {
    // 1. Elementos de la interfaz
    const contenedorR4 = document.getElementById('container-r4');
    const imagen = document.getElementById('main-circuit-img');
    const etiqueta = document.getElementById('circuit-type-label');
    const panelResultado = document.getElementById('resultado');

    // 2. Captura de valores
    const V = parseFloat(document.getElementById('voltaje').value);
    const R1 = parseFloat(document.getElementById('r1').value);
    const R2 = parseFloat(document.getElementById('r2').value);
    const R3 = parseFloat(document.getElementById('r3').value);
    const R4 = (modo === 'mixto') ? parseFloat(document.getElementById('r4').value) : 0;

    // 3. Lógica visual según el modo
    if (modo === 'mixto') {
        contenedorR4.style.display = 'block';
        imagen.src = 'imagenes/Circuito mixto.jpg';
        etiqueta.innerText = 'Modo: MIXTO';
    } else {
        contenedorR4.style.display = 'none';
        if (modo === 'serie') {
            imagen.src = 'imagenes/Circuito serie.jpg';
            etiqueta.innerText = 'Modo: SERIE';
        } else {
            imagen.src = 'imagenes/Circuito paralelo.jpg';
            etiqueta.innerText = 'Modo: PARALELO';
        }
    }

    // 4. Cálculos Eléctricos
    let Req = 0;
    let It = 0;

    if (modo === 'serie') {
        Req = R1 + R2 + R3;
        It = V / Req;
    } 
    else if (modo === 'paralelo') {
        Req = 1 / ((1/R1) + (1/R2) + (1/R3));
        It = V / Req;
    } 
    else if (modo === 'mixto') {
        // Ejemplo de cálculo mixto: (R1 en serie con (R2 y R3 en paralelo)) + R4
        // Ajusta esta fórmula según el esquema exacto de tu clase
        let R_paralelo_23 = 1 / ((1/R2) + (1/R3));
        Req = R1 + R_paralelo_23 + R4;
        It = V / Req;
    }

    // 5. Mostrar resultados en el HTML
    panelResultado.innerHTML = `
        <div class="result-grid">
            <div class="result-item">
                <span class="res-label">Resistencia Total:</span>
                <span class="res-value">${Req.toFixed(3)} kΩ</span>
            </div>
            <div class="result-item">
                <span class="res-label">Corriente Total:</span>
                <span class="res-value">${It.toFixed(3)} mA</span>
            </div>
            <div class="result-item">
                <span class="res-label">Potencia Total:</span>
                <span class="res-value">${(V * It).toFixed(3)} mW</span>
            </div>
        </div>
    `;
}