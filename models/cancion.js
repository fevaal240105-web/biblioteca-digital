var Sequelize = require('sequelize');

module.exports = (conexion) => {
    var cancionSchema = conexion.define('cancion', {
        idCancion: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tituloCancion: {
            type: Sequelize.STRING
        },
        artistaCancion: {
            type: Sequelize.STRING
        },
        albumCancion: {
            type: Sequelize.STRING
        },
        duracionCancion: {
            type: Sequelize.STRING
        },
        imagenCancion: {
            type: Sequelize.TEXT
        },
        youtubeCancion: {
            type: Sequelize.TEXT
        },
        spotifyCancion: {
            type: Sequelize.TEXT
        }
    });
    return cancionSchema;
};