// Importamos las dependencias necesarias
const express = require('express');
const bodyParser = require('body-parser');

// Declaramos las constantes
const app = express();
const PORT = 3000;

// Configuramos el middleware para procesar datos del formulario
app.use(bodyParser.urlencoded({ extended: true }));

// Creamos una variable con el encabezado de Bootstrap para reutilizar en ambas vistas
const bootstrapHead = `
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>App Animales</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
`;

// Ruta para servir la primera vista (Formulario) con su html
// La estructura del HTML lleva su encabezado y unas clases de Bootstrap para hacer el formulario mas agradable a la vista del usuario
// Dentro de las div con Bootstrap se encuentra el formulario con un input, un botón y un placeholder para guiar al usuario. Al presionar el botón ejecuta la acción de llevar al usuario a /mostrar junto con la información introducida por el usuario
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        ${bootstrapHead}
        <body class="bg-light">
            <div class="container d-flex justify-content-center align-items-center vh-100">
                <div class="card shadow p-4" style="max-width: 400px; width: 100%;">
                    <div class="card-body">
                        <h2 class="card-title text-center mb-4 text-primary">Elección de Animal</h2>
                        <form action="/mostrar" method="POST">
                            <div class="mb-3">
                                <label for="animal" class="form-label">Nombre del animal:</label>
                                <input type="text" class="form-control" id="animal" name="animal" placeholder="Ej. Tigre" required>
                            </div>
                            <div class="d-grid">
                                <button type="submit" class="btn btn-primary">Enviar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Ruta para servir la segunda vista (Resultado)
// Se replica el contenido de la primera vista, sin el formulario para esta vez mostrar el animal ingresado por el usuario que fue enviado por el formulario. 
app.post('/mostrar', (req, res) => {
    const animal = req.body.animal;
    res.send(`
        <!DOCTYPE html>
        <html lang="es">
        ${bootstrapHead}
        <body class="bg-light">
            <div class="container d-flex justify-content-center align-items-center vh-100">
                <div class="card shadow p-5 text-center" style="max-width: 500px;">
                    <div class="card-body">
                        <h1 class="display-6 mb-3">Tu animal favorito es:</h1>
                        <h2 class="text-success fw-bold text-uppercase mb-4">${animal}</h2>
                        <a href="/" class="btn btn-outline-secondary">Volver a intentar</a>
                    </div>
                </div>
            </div>
        </body>
        </html>
    `);
});

// Iniciar el servidor, apuntar al puerto previamente declarado
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
