var router = require('express').Router();
var { libro } = require('../conexion');

//ruta para la pagina de insertar libro
router.get('/insertarLibro', (req, res) => {
    res.render('pages/insertarLibro');
});

//ruta para insertar un registro
router.post('/guardarLibro', (req, res) => {
    libro.create(req.body)
        .then(() => {
            console.log('Se inserto correctamente');
            res.redirect('/listarLibros');
        })
        .catch((e) => {
            console.log('Error al insertar: ' + e);
        });
});

//ruta para obtener todos los libros
router.get('/listarLibros', (req, res) => {
    libro.findAll()
        .then((data) => {
            res.render('pages/listarLibros', { libros: data });
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e);
        });
});

//ruta para obtener un libro por su id
router.get('/buscarLibro/:idLibro', (req, res) => {
    libro.findAll({
        where: {
            idLibro: req.params.idLibro
        }
    })
        .then((data) => {
            res.render('pages/modificarLibro', { libro: data });
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e);
        });
});

//ruta para modificar un libro existente
router.post('/modificarLibro', (req, res) => {
    var idLibro = req.body.idLibro;
    const libroModificado = {
        tituloLibro: req.body.tituloLibro,
        autorLibro: req.body.autorLibro,
        editorialLibro: req.body.editorialLibro,
        anioLibro: req.body.anioLibro
    };
    libro.update(libroModificado, {
        where: {
            idLibro: idLibro
        }
    })
        .then(() => {
            console.log('Se modifico correctamente');
            res.redirect('/listarLibros');
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e);
        });
});

//ruta para eliminar un libro
router.get('/eliminarLibro/:idLibro', (req, res) => {
    libro.destroy({
        where: {
            idLibro: req.params.idLibro
        }
    })
        .then(() => {
            console.log('Se elimino correctamente');
            res.redirect('/listarLibros');
        })
        .catch((e) => {
            console.log('Error al eliminar: ' + e);
        });
});

module.exports = router;