var express = require('express');
var canciones = require('./routes/cancion-routes');
var libros = require('./routes/libro-routes');

var app = express();

//motor de vistas
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/', canciones);
app.use('/', libros);

var port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log('Servidor corriendo en el puerto: ' + port);
});