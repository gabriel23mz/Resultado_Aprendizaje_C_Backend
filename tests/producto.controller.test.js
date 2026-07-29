import { jest } from "@jest/globals";
import { Op } from "sequelize";

const findAllMock = jest.fn();

jest.unstable_mockModule("../models/ProductoModel.js", () => ({
  ProductoModel: {
    findAll: findAllMock,
  },
}));

const { getProductoNombre } = await import("../controller/producto.controller.js");

describe("Pruebas unitarias - getProductoNombre", () => {

  let req;
  let res;

  beforeEach(() => {
    req = {
      params: {},
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    findAllMock.mockReset();
  });

  test("CP-01: Debe retornar los productos encontrados por nombre", async () => {

    req.params.nombre = "Laptop";

    const productos = [
      {
        id: 1,
        nombre: "Laptop Lenovo",
      },
    ];

    findAllMock.mockResolvedValue(productos);

    await getProductoNombre(req, res);

    expect(findAllMock).toHaveBeenCalledWith({
      where: {
        estado: true,
        nombre: {
          [Op.like]: "%Laptop%",
        },
      },
      order: [["id", "ASC"]],
    });

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      mensaje: "Productos encontrados correctamente",
      data: productos,
    });

  });

  test("CP-02: Debe retornar un arreglo vacío cuando no existen coincidencias", async () => {

    req.params.nombre = "ProductoInexistente";

    findAllMock.mockResolvedValue([]);

    await getProductoNombre(req, res);

    expect(findAllMock).toHaveBeenCalledWith({
      where: {
        estado: true,
        nombre: {
          [Op.like]: "%ProductoInexistente%",
        },
      },
      order: [["id", "ASC"]],
    });

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith({
      success: true,
      mensaje: "Productos encontrados correctamente",
      data: [],
    });

  });

});

