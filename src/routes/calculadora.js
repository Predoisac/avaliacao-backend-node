import express from "express"
import ControllerCalc from "../controllers/calculadora.js"

const router = express.Router()

router.get("/ops", ControllerCalc.Operacoes)

router.post("/adicao", ControllerCalc.Adicao)
router.post("/subtracao", ControllerCalc.Subtracao)
router.post("/multiplicacao", ControllerCalc.Multiplicacao)
router.post("/divisao", ControllerCalc.Divisao)
router.post("/potencia", ControllerCalc.Potencia)
router.post("/raiz", ControllerCalc.Raiz)

export default router