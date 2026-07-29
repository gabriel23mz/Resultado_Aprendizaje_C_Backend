import { Op } from "sequelize";
import { ProductoModel } from "../models/ProductoModel.js";

export const createProducto = async (req, res) => {
  try {
    const { nombre, descripcion, categoria, precio, stock } = req.body;

    if (!nombre?.trim() || !descripcion?.trim() || !categoria?.trim()) {
      return res.status(400).json({
        success: false,
        mensaje: "Complete todos los campos",
      });
    }

    const precioDecimal = Number(precio);
    if (precio === "" || precio === null || Number.isNaN(precioDecimal) || precioDecimal < 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El precio debe ser un numero mayor o igual a 0",
      });
    }

    const stockEntero = Number(stock);

    if (stock === "" || stock === null || !Number.isInteger(stockEntero) || stockEntero < 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El stock debe ser entero mayor o igual a 0",
      });
    }

    const producto = await ProductoModel.create({
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      categoria: categoria.trim(),
      precio: precioDecimal,
      stock: stockEntero,
    });

    return res.status(201).json({
      success: true,
      mensaje: "Producto creado correctamente",
      data: producto,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al crear",
      error: error.message,
    });
  }
}


export const getProductos = async (req, res) => {
  try {
    const productos = await ProductoModel.findAll({
      where: {
        estado: true,
      },
      order: [["id", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      mensaje: "Productos obtenidos correctamente",
      data: productos,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al obtener",
      error: error.message,
    });
  }
};


export const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;

    
    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El Id debe ser entero mayor que 0",
      });
    }

    const { nombre, descripcion, categoria, precio, stock } = req.body;

    if (!nombre?.trim() || !descripcion?.trim() || !categoria?.trim()) {
      return res.status(400).json({
        success: false,
        mensaje: "Complete todos los campos",
      });
    }

    const precioDecimal = Number(precio);
    if (precio === "" || precio === null || Number.isNaN(precioDecimal) || precioDecimal < 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El precio debe ser un numero mayor o igual a 0",
      });
    }

    const stockEntero = Number(stock);

    if (stock === "" || stock === null || !Number.isInteger(stockEntero) || stockEntero < 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El stock debe ser entero mayor o igual a 0",
      });
    }

    const producto = await ProductoModel.findByPk(idNum);

    if(!producto) {
      return res.status(404).json({
        success: false,
        mensaje: "Producto no encontraado",
      });
    }

    if(!producto.estado) {
      return res.status(400).json({
        success: false,
        mensaje: "El producto fue eliminado",
      });
    }

    await producto.update({
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      categoria: categoria.trim(),
      precio: precioDecimal,
      stock: stockEntero,
    });

    return res.status(200).json({
      success: true,
      mensaje: "Producto actualizado correctamente",
      data: producto,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al actualizar",
      error: error.message,
    });
  }
}


export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;

    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El id debe ser entero mayor que cero",
      });
    }

    const producto = await ProductoModel.findByPk(idNum);

    if (!producto) {
      return res.status(404).json({
        success: false,
        mensaje: "Producto no encontraado",
      });
    }

    if (!producto.estado) {
      return res.status(400).json({
        success: false,
        mensaje: "El producto ya se encuentra eliminado",
      });
    }

    await producto.update({
      estado: false,
    });

    return res.status(200).json({
      success: true,
      mensaje: "Producto eliminado correctamente",
      data: producto,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al eliminar",
      error: error.message,
    });
  }
};

export const getProductoId = async (req, res) => {
  try {
    const { id } = req.params;

    const idNum = Number(id);

    if (!Number.isInteger(idNum) || idNum <= 0) {
      return res.status(400).json({
        success: false,
        mensaje: "El Id debe ser entero mayor que 0",
      });
    }

    const producto = await ProductoModel.findByPk(idNum);

    if(!producto) {
      return res.status(404).json({
        success: false,
        mensaje: "Producto no encontraado",
      });
    }

    if(!producto.estado) {
      return res.status(400).json({
        success: false,
        mensaje: "El producto fue eliminado",
      });
    }

    return res.status(200).json({
      success: true,
      mensaje: "Producto encontrado correctamente",
      data: producto,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al actualizar",
      error: error.message,
    });
  }
}

export const getProductoNombre = async (req, res) => {
  try {
    const { nombre } = req.params;

    if (!nombre?.trim()) {
      return res.status(400).json({
        success: false,
        mensaje: "Debe ingresar un nombre",
      });
    }

    const productos = await ProductoModel.findAll({
      where: {
        estado: true,
        nombre: {
          [Op.like]: `%${nombre.trim()}%`,
        },
      },
      order: [["id", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      mensaje: "Productos encontrados correctamente",
      data: productos,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      mensaje: "Error al buscar productos",
      error: error.message,
    });
  }
};
