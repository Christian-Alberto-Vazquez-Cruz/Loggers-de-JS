import { Router } from "express";
import { logger } from "../configs/pino.config.js";
const router = Router()


// GET http://localhost:3002/publications
router.get('/', (req, res) => {
    req.log.info("GET /publications recibido")
    res.send("Publicaciones obtenidas")
})


/* POST http://localhost:3002/publications
 Body {
    "userId": "7"
 }  
*/
router.post("/", (req, res) => {
    const { userId } = req.body
    req.log.info("Publicacion creada", {userId})
    res.send(`Publicacion creada por usuario ${userId}`)
})

/* PATCH http://localhost:3002/publications/6 (solo id 1 tiene permiso)
 Body {
    "userId": "7"
 }
*/
router.patch("/:id", (req, res) => {
    const userId = req.body.userId
    const publicationId = req.params.id

    // Simula que solo el usuario 1 tiene permiso
    if (userId !== "1") {
        req.log.warn({ publicationId, userId }, "Intento de modificacion sin permiso")
        return res.status(403).send("No tienes permiso para modificar este elemento")
    }
    
    req.log.info({ publicationId, userId }, "Publicacion actualizada")
    res.send(`Publicación ${publicationId} modificada por usuario ${userId}`)
})


// DELETE http://localhost:3002/publications/6
router.delete("/:id", (req, res) => {
    const publicationId = req.params.id
    req.log.debug({ params: req.params, headers: req.headers }, "Parametros recibidos")
    req.log.info({ publicationId }, "Publicacion eliminada")
    res.send("Publicacion eliminada")
})

// PUT http://localhost:3002/publications
router.put("/", (req, res) => {
    req.log.error("Ha ocurrido un error en BD")
    res.send("Servicio no disponible. Intente más tarde")
})

export default router