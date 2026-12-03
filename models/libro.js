var sequelize = require('sequelize');

module.exports = (conexion) => {
    const LibroSchema = conexion.define('libro', {
        idLibro: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tituloLibro: {
            type: sequelize.STRING
        },
        autorLibro: {
            type: sequelize.STRING
        },
        editorialLibro: {
            type: sequelize.STRING
        },
        anioLibro: {
            type: sequelize.INTEGER
        }
    });
    return LibroSchema;
}