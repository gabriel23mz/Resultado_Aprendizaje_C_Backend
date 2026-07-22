import { Router } from "express";
import * as crud_productos from "../controller/producto.controller.js";



const router = Router();

router.post("/", crud_productos.createProducto);

router.get("/", crud_productos.getProductos);
router.get("/:id", crud_productos.getProductoId);

router.put("/:id", crud_productos.updateProducto);

router.delete("/:id", crud_productos.deleteProducto);

export default router;

