var router = require('express').Router();
var { cancion } = require('../conexion');

//ruta raiz
router.get('/', (req, res) => {
    res.render('pages/index');
});

//ruta para la pagina de insertar cancion
router.get('/insertarCancion', (req, res) => {
    res.render('pages/insertarCancion');
});

//ruta para insertar un registro
router.post('/guardarCancion', (req, res) => {
    cancion.create(req.body)
        .then(() => {
            console.log('Se inserto correctamente');
            res.redirect('/listarCanciones');
        })
        .catch((e) => {
            console.log('Error al insertar: ' + e);
        });
});

//ruta para obtener todas las canciones
router.get('/listarCanciones', (req, res) => {
    cancion.findAll()
        .then((data) => {
            res.render('pages/listarCanciones', { canciones: data });
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e);
        });
});

//ruta para obtener una cancion por su id
router.get('/buscarCancion/:idCancion', (req, res) => {
    cancion.findAll({
        where: {
            idCancion: req.params.idCancion
        }
    })
        .then((data) => {
            res.render('pages/modificarCancion', { cancion: data });
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e);
        });
});

//ruta para modificar una cancion existente
router.post('/modificarCancion', (req, res) => {
    var idCancion = req.body.idCancion;
    const cancionModificada = {
        tituloCancion: req.body.tituloCancion,
        artistaCancion: req.body.artistaCancion,
        albumCancion: req.body.albumCancion,
        duracionCancion: req.body.duracionCancion
    };
    cancion.update(cancionModificada, {
        where: {
            idCancion: idCancion
        }
    })
        .then(() => {
            console.log('Se modifico correctamente');
            res.redirect('/listarCanciones');
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e);
        });
});

//ruta para eliminar una cancion
router.get('/eliminarCancion/:idCancion', (req, res) => {
    cancion.destroy({
        where: {
            idCancion: req.params.idCancion
        }
    })
        .then(() => {
            console.log('Se elimino correctamente');
            res.redirect('/listarCanciones');
        })
        .catch((e) => {
            console.log('Error al eliminar: ' + e);
        });
});

module.exports = router;