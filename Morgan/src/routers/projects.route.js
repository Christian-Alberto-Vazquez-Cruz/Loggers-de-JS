import {Router} from 'express'

const router = Router()

// GET http://localhost:3000/projects
router.get("/", (req, res) => {
    res.send("Proyectos obtenidos")
})

router.post("/", (req, res) => {
    res.send("Proyecto creado")
})

router.patch("/", (req, res) => {
    res.send("Proyecto modificado")
})

router.delete("/", (req, res) => {
    res.send("Proyecto eliminado")
})

export default router