var express = require('express');
var router = express.Router();
var { libro } = require('../conexion');

router.get('/', function(req, res) {
    libro.findAll()
    .then(function(libros) {
        res.render('pages/listarLibros', { libros: libros });
    })
    .catch(function(e) {
        console.log('Error al listar libros: ' + e);
    });
});

router.get('/insertarLibro', function(req, res) {
    res.render('pages/insertarLibro');
});

router.post('/insertarLibro', function(req, res) {
    libro.create({
        tituloLibro: req.body.tituloLibro,
        autorLibro: req.body.autorLibro,
        editorialLibro: req.body.editorialLibro,
        anioLibro: req.body.anioLibro,
        imagenLibro: req.body.imagenLibro,
        enlaceLibro: req.body.enlaceLibro
    })
    .then(function() {
        res.redirect('/libros');
    })
    .catch(function(e) {
        console.log('Error al insertar libro: ' + e);
    });
});

router.get('/modificarLibro/:idLibro', function(req, res) {
    libro.findByPk(req.params.idLibro)
    .then(function(l) {
        res.render('pages/modificarLibro', { libro: l });
    })
    .catch(function(e) {
        console.log('Error al buscar libro: ' + e);
    });
});

router.post('/modificarLibro', function(req, res) {
    libro.update({
        tituloLibro: req.body.tituloLibro,
        autorLibro: req.body.autorLibro,
        editorialLibro: req.body.editorialLibro,
        anioLibro: req.body.anioLibro,
        imagenLibro: req.body.imagenLibro,
        enlaceLibro: req.body.enlaceLibro
    }, {
        where: { idLibro: req.body.idLibro }
    })
    .then(function() {
        res.redirect('/libros');
    })
    .catch(function(e) {
        console.log('Error al modificar libro: ' + e);
    });
});

router.get('/eliminarLibro/:idLibro', function(req, res) {
    libro.destroy({
        where: { idLibro: req.params.idLibro }
    })
    .then(function() {
        res.redirect('/libros');
    })
    .catch(function(e) {
        console.log('Error al eliminar libro: ' + e);
    });
});

module.exports = router;