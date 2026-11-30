import { Router } from "express";
import { atualizar, buscarPorId, criar, excluir, listar } from "../controllers/livrosController.js";

const router = Router();

router.get("/", listar);
router.get("/:id", buscarPorId);
router.post("/", criar);
router.put("/:id", atualizar);
router.delete("/:id", excluir);

export default router;
