// Utilizamos module.exports para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Usamos sequelize.define para definir el modelo "estudiante" y sus atributos
    const Estudiante = sequelize.define("estudiante", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING
        },
        carnet: {
            type: Sequelize.STRING,
            unique: true
        },
        correo: {
            type: Sequelize.STRING
        }
    });

    return Estudiante;
};
