module.exports = app => {

    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();

    // Crear un nuevo préstamo (asignar libro a estudiante)
    router.post("/create/", prestamos.create);
    // Obtener los préstamos de un estudiante por su ID
    router.get("/estudiante/:id", prestamos.findByEstudiante);
    // Marcar préstamo como devuelto (PUT con fechaDevolucion)
    router.put("/devolver/:id", prestamos.markAsReturned);

    // Ejemplo: http://localhost:PUERTO/api/prestamos/
    app.use("/api/prestamos", router);
};
