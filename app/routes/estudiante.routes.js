module.exports = app => {

    const estudiantes = require("../controllers/estudiante.controller.js");
    const prestamos = require("../controllers/prestamo.controller.js");

    var router = require("express").Router();

    // Create a new Estudiante
    router.post("/create/", estudiantes.create);
    // Retrieve all Estudiantes
    router.get("/", estudiantes.findAll);
    
    // Retrieve all Estudiantes with their prestamos
    router.get("/:id/prestamos", prestamos.findByEstudiante);

    // Retrieve one Estudiante by ID
    router.get("/:id", estudiantes.findOne);
    // Update an Estudiante by ID
    router.put("/update/:id", estudiantes.update);
    // Delete an Estudiante by ID
    router.delete("/delete/:id", estudiantes.delete);
    // Delete all Estudiantes
    router.delete("/deleteAll", estudiantes.deleteAll);

    // Ejemplo: http://localhost:PUERTO/api/estudiantes/
    app.use("/api/estudiantes", router);
};
