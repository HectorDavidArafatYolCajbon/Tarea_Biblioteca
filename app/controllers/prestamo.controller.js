// importamos db, los modelos en este caso si tenemos uno o más, se puede referenciar db."nombreModelo"
const db = require("../models");
const Prestamo = db.prestamos;
const Libro = db.libros;
const Estudiante = db.estudiantes;

// Crear un nuevo préstamo
exports.create = async (req, res) => {
    const { libroId, estudianteId, fechaPrestamo } = req.body;

    if (!libroId || !estudianteId || !fechaPrestamo) {
        return res.status(400).send({
            message: "Los campos 'libroId', 'estudianteId' y 'fechaPrestamo' son obligatorios."
        });
    }

    try {
        // Verificamos si el libro existe y está disponible
        const libro = await Libro.findByPk(libroId);
        if (!libro) {
            return res.status(404).send({ message: "Libro no encontrado." });
        }

        if (!libro.disponible) {
            return res.status(400).send({ message: "El libro no está disponible para préstamo." });
        }

        // Creamos el préstamo
        const prestamo = await Prestamo.create({
            libroId,
            estudianteId,
            fechaPrestamo
        });

        // Marcamos el libro como no disponible
        await libro.update({ disponible: false });

        res.send(prestamo);
    } catch (error) {
        res.status(500).send({
            message: "Error al registrar el préstamo.",
            error
        });
    }
};

// Obtener todos los préstamos de un estudiante
exports.findByEstudiante = (req, res) => {
    const id = req.params.id;

    Prestamo.findAll({
        where: { estudianteId: id },
        include: [
            { model: Libro },
            { model: Estudiante }
        ]
    })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: "Error al obtener préstamos del estudiante con id=" + id
            });
        });
};

// Marcar préstamo como devuelto (actualizar fechaDevolucion)
exports.markAsReturned = async (req, res) => {
    const id = req.params.id;
    const { fechaDevolucion } = req.body;

    try {
        const prestamo = await Prestamo.findByPk(id);

        if (!prestamo) {
            return res.status(404).send({ message: "Préstamo no encontrado." });
        }

        if (prestamo.fechaDevolucion) {
            return res.status(400).send({ message: "El préstamo ya fue marcado como devuelto." });
        }

        await prestamo.update({ fechaDevolucion });

        // Al devolver el libro, lo marcamos como disponible otra vez
        const libro = await Libro.findByPk(prestamo.libroId);
        if (libro) await libro.update({ disponible: true });

        res.send({ message: "Préstamo marcado como devuelto correctamente." });
    } catch (error) {
        res.status(500).send({
            message: "Error al marcar el préstamo como devuelto.",
            error
        });
    }
};
