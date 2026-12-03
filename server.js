var express = require('express');
var path = require('path');
var rutaCanciones = require('./routes/cancion-routes');
var rutaLibros = require('./routes/libro-routes');

var app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', function(req, res) {
    res.render('pages/index');
});

app.use('/canciones', rutaCanciones);
app.use('/libros', rutaLibros);

var port = process.env.PORT || 3000;
app.listen(port, function() {
    console.log('Servidor corriendo en el puerto: ' + port);
});