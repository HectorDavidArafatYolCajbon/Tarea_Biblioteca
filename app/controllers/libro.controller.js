// importamos db, los modelos en este caso si tenemos uno o más, se puede referenciar db."nombreModelo"
const db = require("../models");
const Libro = db.libros;
const Op = db.Sequelize.Op;

// Create and Save a new Libro
exports.create = (req, res) => {
    // Validamos que dentro del request no venga vacío el campo titulo
    if (!req.body.titulo) {
        res.status(400).send({
            message: "El campo 'titulo' no puede estar vacío."
        });
        return;
    }

    // Definimos el objeto libro con la estructura del request
    const libro = {
        titulo: req.body.titulo,
        autor: req.body.autor,
        anioPublicacion: req.body.anioPublicacion,
        genero: req.body.genero,
        disponible: req.body.disponible !== undefined ? req.body.disponible : true
    };

    // Guardamos el nuevo libro en la base de datos
    Libro.create(libro)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el libro."
            });
        });
};

// Retrieve all Libros from the database
exports.findAll = (req, res) => {
    const titulo = req.query.titulo;
    var condition = titulo ? { titulo: { [Op.iLike]: `%${titulo}%` } } : null;

    Libro.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los libros."
            });
        });
};

// Find a single Libro with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Libro.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró el libro con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el libro con id=" + id
            });
        });
};

// Update a Libro by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Libro.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar el libro con id=${id}. Puede que no se haya encontrado o el cuerpo del request está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el libro con id=" + id
            });
        });
};

// Delete a Libro with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;

    Libro.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Libro eliminado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el libro con id=${id}. Puede que no se haya encontrado.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el libro con id=" + id
            });
        });
};

// Delete all Libros from the database
exports.deleteAll = (req, res) => {
    Libro.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `Se eliminaron ${nums} libros.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al eliminar todos los libros."
            });
        });
};

// Find all available (disponible=true) libros
exports.findAllDisponibles = (req, res) => {
    Libro.findAll({ where: { disponible: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar los libros disponibles."
            });
        });
};
