// Utilizamos module.exports para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Usamos sequelize.define para definir el modelo "prestamo" y sus atributos
    const Prestamo = sequelize.define("prestamo", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        fechaPrestamo: {
            type: Sequelize.DATEONLY
        },
        fechaDevolucion: {
            type: Sequelize.DATEONLY,
            allowNull: true
        }
    });

    return Prestamo;
};
