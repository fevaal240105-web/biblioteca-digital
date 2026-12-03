var sequelize = require('sequelize');

module.exports = (conexion) => {
    const CancionSchema = conexion.define('cancion', {
        idCancion: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tituloCancion: {
            type: sequelize.STRING
        },
        artistaCancion: {
            type: sequelize.STRING
        },
        albumCancion: {
            type: sequelize.STRING
        },
        duracionCancion: {
            type: sequelize.STRING
        }
    });
    return CancionSchema;
}