import { Router } from "express";
import { logger } from "../configs/winston.config.js";
const router = Router()


// GET http://localhost:3001/publications
router.get('/', (req, res) => {
    req.log.http("GET /publications recibido")
    res.send("Publicaciones obtenidas")
})


/* POST http://localhost:3001/publications
 Body {
    "userId": "7"
 }  
*/
router.post("/", (req, res) => {
    const { userId } = req.body
    req.log.info("Publicación creada", {userId})
    res.send(`Publicación creada por usuario ${userId}`)
})

/* PATCH http://localhost:3001/publications/6 (solo id 1 tiene permiso)
 Body {
    "userId": "7"
 }
*/
router.patch("/:id", (req, res) => {
    const userId = req.body.userId
    const publicationId = req.params.id

    // Simula que solo el usuario 1 tiene permiso
    if (userId !== "1") {
        req.log.warn("Intento de modificación sin permiso", { publicationId, userId })
        return res.status(403).send("No tienes permiso para modificar este elemento")
    }

    req.log.info("Publicación actualizada", { publicationId, userId })
    res.send(`Publicación ${publicationId} modificada por usuario ${userId}`)
})


// DELETE http://localhost:3001/publications/6
router.delete("/:id", (req, res) => {
    const publicationId = req.params.id
    req.log.debug("Parámetros recibidos", { params: req.params, headers: req.headers })
    req.log.info("Publicación eliminada", { publicationId })
    res.send(`Publicación ${publicationId} eliminada`)
})

router.put("/", (req, res) => {
    req.log.error("Ha ocurrido un error en BD")
    res.send("Servicio no disponible. Intente más tarde")
})

export default router