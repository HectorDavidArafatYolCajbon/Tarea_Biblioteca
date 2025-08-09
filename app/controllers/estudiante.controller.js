// importamos db, los modelos en este caso si tenemos uno o más, se puede referenciar db."nombreModelo"
const db = require("../models");
const Estudiante = db.estudiantes;
const Op = db.Sequelize.Op;

// Create and Save a new Estudiante
exports.create = (req, res) => {
    if (!req.body.nombre || !req.body.carnet) {
        res.status(400).send({
            message: "Los campos 'nombre' y 'carnet' son obligatorios."
        });
        return;
    }

    const estudiante = {
        nombre: req.body.nombre,
        carnet: req.body.carnet,
        correo: req.body.correo
    };

    Estudiante.create(estudiante)
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear el estudiante."
            });
        });
};

// Retrieve all Estudiantes
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Estudiante.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al obtener los estudiantes."
            });
        });
};

// Find a single Estudiante by ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Estudiante.findByPk(id)
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `Estudiante no encontrado con id=${id}` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener el estudiante con id=" + id
            });
        });
};

// Update an Estudiante by ID
exports.update = (req, res) => {
    const id = req.params.id;

    Estudiante.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Estudiante actualizado correctamente." });
            else res.send({ message: `No se pudo actualizar el estudiante con id=${id}` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar el estudiante con id=" + id
            });
        });
};

// Delete an Estudiante by ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Estudiante.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Estudiante eliminado correctamente." });
            else res.send({ message: `No se pudo eliminar el estudiante con id=${id}` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al eliminar el estudiante con id=" + id
            });
        });
};

// Delete all Estudiantes
exports.deleteAll = (req, res) => {
    Estudiante.destroy({ where: {}, truncate: false })
        .then(nums => {
            res.send({ message: `Se eliminaron ${nums} estudiantes.` });
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al eliminar todos los estudiantes."
            });
        });
};
