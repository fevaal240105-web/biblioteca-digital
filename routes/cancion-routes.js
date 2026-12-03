var express = require('express');
var router = express.Router();
var { cancion } = require('../conexion');

router.get('/', function(req, res) {
    cancion.findAll()
    .then((canciones) => {
        res.render('pages/listarCanciones', { canciones: canciones });
    })
    .catch((e) => {
        console.log('Error al listar canciones: ' + e);
    });
});

router.get('/insertarCancion', function(req, res) {
    res.render('pages/insertarCancion');
});

router.post('/insertarCancion', function(req, res) {
    cancion.create({
        tituloCancion: req.body.tituloCancion,
        artistaCancion: req.body.artistaCancion,
        albumCancion: req.body.albumCancion,
        duracionCancion: req.body.duracionCancion,
        imagenCancion: req.body.imagenCancion,
        youtubeCancion: req.body.youtubeCancion,
        spotifyCancion: req.body.spotifyCancion
    })
    .then(() => {
        res.redirect('/canciones');
    })
    .catch((e) => {
        console.log('Error al insertar cancion: ' + e);
    });
});

router.get('/modificarCancion/:idCancion', function(req, res) {
    cancion.findByPk(req.params.idCancion)
    .then((c) => {
        res.render('pages/modificarCancion', { cancion: c });
    })
    .catch((e) => {
        console.log('Error al buscar cancion: ' + e);
    });
});

router.post('/modificarCancion', function(req, res) {
    cancion.update({
        tituloCancion: req.body.tituloCancion,
        artistaCancion: req.body.artistaCancion,
        albumCancion: req.body.albumCancion,
        duracionCancion: req.body.duracionCancion,
        imagenCancion: req.body.imagenCancion,
        youtubeCancion: req.body.youtubeCancion,
        spotifyCancion: req.body.spotifyCancion
    }, {
        where: { idCancion: req.body.idCancion }
    })
    .then(() => {
        res.redirect('/canciones');
    })
    .catch((e) => {
        console.log('Error al modificar cancion: ' + e);
    });
});

router.get('/eliminarCancion/:idCancion', function(req, res) {
    cancion.destroy({
        where: { idCancion: req.params.idCancion }
    })
    .then(() => {
        res.redirect('/canciones');
    })
    .catch((e) => {
        console.log('Error al eliminar cancion: ' + e);
    });
});

module.exports = router;