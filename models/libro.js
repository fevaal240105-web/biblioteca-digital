var Sequelize = require('sequelize');

module.exports = (conexion) => {
    var libroSchema = conexion.define('libro', {
        idLibro: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tituloLibro: {
            type: Sequelize.STRING
        },
        autorLibro: {
            type: Sequelize.STRING
        },
        editorialLibro: {
            type: Sequelize.STRING
        },
        anioLibro: {
            type: Sequelize.INTEGER
        },
        imagenLibro: {
            type: Sequelize.TEXT
        },
        enlaceLibro: {
            type: Sequelize.STRING(500),
            allowNull: true
     }   
    });
    return libroSchema;
};