const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/ventas', (req, res) => {
    const jsonPath = path.join(__dirname, 'ventas.json');

    fs.readFile(jsonPath, 'utf8', (err, data) => {
        if (err) {
            console.error("Error al leer el archivo ventas.json:", err);
            return res.status(500).json({ error: "No se pudo leer el archivo de datos" });
        }

        try {
            const datosOriginales = JSON.parse(data);

            const datosModificados = datosOriginales.map(item => {
                // Modificar los valores al presionar el botón actualizar
                const factorAleatorio = 0.85 + Math.random() * 0.30;
                
                const nuevasVentas = Math.max(10, Math.round(item.ventas * factorAleatorio));
                
                //Esto con el fin de no obtener los mismos números al actualizar al dashboard
                const nuevosIngresos = nuevasVentas * item.precio;

                return {
                    producto: item.producto,
                    mes: item.mes,
                    ventas: nuevasVentas,
                    ingresos: nuevosIngresos,
                    precio: item.precio
                };
            });

            res.json(datosModificados);

        } catch (parseErr) {
            console.error("Error al procesar el formato JSON:", parseErr);
            res.status(500).json({ error: "Error en el formato del archivo de datos" });
        }
    });
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`================================================================`);
    console.log(` ¡Servidor de la Actividad 1 encendido con éxito!`);
    console.log(` Tu dashboard interactivo ya está listo.`);
    console.log(` Abre tu navegador e ingresa a: http://localhost:${PORT}`);
    console.log(`================================================================`);
});