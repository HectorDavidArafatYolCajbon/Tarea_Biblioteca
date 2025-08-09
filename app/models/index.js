// usamos la función require para cargar el módulo db.config.js para traer los parámetros preconfigurados de la BD
const dbConfig = require("../config/db.config.js");

// cargamos el módulo sequelize "ORM" para el manejo de las entidades como objetos
const Sequelize = require("sequelize");

// creamos una variable sequelize y la inicializamos como un objeto Sequelize con la información de la BD
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

// creamos un objeto db para contener todos los modelos y la conexión
const db = {};

// guardamos las referencias a Sequelize y la instancia de conexión
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// importamos los modelos definidos en su respectivo archivo
db.libros = require("./libro.model.js")(sequelize, Sequelize);
db.estudiantes = require("./estudiante.model.js")(sequelize, Sequelize);
db.prestamos = require("./prestamo.model.js")(sequelize, Sequelize);

// definimos las relaciones entre los modelos

// Un libro puede tener muchos préstamos
db.libros.hasMany(db.prestamos, { foreignKey: 'libroId' });
db.prestamos.belongsTo(db.libros, { foreignKey: 'libroId' });

// Un estudiante puede tener muchos préstamos
db.estudiantes.hasMany(db.prestamos, { foreignKey: 'estudianteId' });
db.prestamos.belongsTo(db.estudiantes, { foreignKey: 'estudianteId' });

// se utiliza module.exports para que el objeto db pueda ser accedido desde otras clases
module.exports = db;
