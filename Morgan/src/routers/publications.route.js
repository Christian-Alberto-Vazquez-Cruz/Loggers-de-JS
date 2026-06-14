import { Router } from 'express'

const router = Router()

// GET http://localhost:3000/publications
router.get("/", (req, res) => {
    res.send("Publicaciones obtenidas")
})

// GET http://localhost:3000/publications/6
router.get("/:id", (req, res) => {
    res.send(`Publicación ${req.params.id} obtenida`)
})

/* POST http://localhost:3000/publications
 Body {
    "userId": "7"
 }
*/
router.post("/", (req, res) => {
    const { userId } = req.body
    res.send(`Publicación creada por usuario ${userId}`)
})

/* PATCH http://localhost:3000/publications/6
 Body {
    "userId": "7"
 }
*/
router.patch("/:id", (req, res) => {
    const { userId } = req.body
    res.send(`Publicación ${req.params.id} modificada por usuario ${userId}`)
})

// DELETE http://localhost:3000/publications/6
router.delete("/:id", (req, res) => {
    res.send(`Publicación ${req.params.id} eliminada`)
})

export default router