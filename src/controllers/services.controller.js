import path from "node:path";
import ServiceManager from "../managers/ServiceManager.js";

const databasePath = path.join(
    import.meta.dirname,
    "..",
    "data",
    "services.json",
);

const manager = new ServiceManager(databasePath);
export const getServices = async (req, res) => {

  try {
    const { category, available } = req.query;
    let services = await manager.getServices();

    if (category) {
      services = services.filter(
        (service) => service.category.toLowerCase() === category.toLowerCase(),
      );
    }

    if (available !== undefined) {
      if (available !== "true" && available !== "false") {
        return res.status(400).json({
          status: "error",
          message: "El parámetro available debe ser true o false",
        });
      }

      const isAvailable = available === "true";
      services = services.filter(
        (service) => service.available === isAvailable,
      );
    }

    res.status(200).json({
      status: "success",
      payload: services,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al obtener los servicios",
    });
  }
};