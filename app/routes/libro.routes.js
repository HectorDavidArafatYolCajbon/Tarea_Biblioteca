module.exports = app => {

    const libros = require("../controllers/libro.controller.js");
    var router = require("express").Router();

    // Create a new Libro
    router.post("/create/", libros.create);
    // Retrieve all Libros
    router.get("/", libros.findAll);
    // Retrieve only libros disponibles
    router.get("/disponibles", libros.findAllDisponibles);
    // Retrieve one Libro by ID
    router.get("/:id", libros.findOne);
    // Update a Libro by ID
    router.put("/update/:id", libros.update);
    // Delete a Libro by ID
    router.delete("/delete/:id", libros.delete);
    // Delete all Libros
    router.delete("/deleteAll", libros.deleteAll);
    

    // Podemos utilizar app.use("EndPoint", router) para simplificar el URI
    // Ejemplo: http://localhost:PUERTO/api/libros/
    app.use("/api/libros", router);
};
