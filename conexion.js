var sequelize = require('sequelize');
var cancionModelo = require('./models/cancion');
var libroModelo = require('./models/libro');

//Conexion con la BD
const conexion = new sequelize('biblioteca', '2eq2hY7KrXES7uj.root', 'yYHR0EiXp4AYP0XW', {
    host: 'gateway01.us-west-2.prod.aws.tidbcloud.com',
    port: '4000',
    dialect: 'mysql',
    dialectOptions: {
        ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        }
    }
});

const cancion = cancionModelo(conexion);
const libro = libroModelo(conexion);

conexion.sync({ force: false })
.then(() => {
    console.log('Conexion con la BD establecida correctamente');
})
.catch((e) => {
    console.log('Error al conectar con la BD: ' + e);
});

module.exports = {
    cancion,
    libro
}