import path from "node:path";
import ServiceManager from "../managers/ServiceManager.js";
import { ServiceService } from "../services/services.service.js";

const databasePath = path.join(
  import.meta.dirname,
  "..",
  "data",
  "services.json",
);

const manager = new ServiceManager(databasePath);
const serviceService = new ServiceService();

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

export const getServiceById = async (req, res) => {
  try {
    const { sid } = req.params;

    const serviceId = Number(sid);
    if (!Number.isInteger(serviceId) || serviceId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de servicio inválido",
      });
    }

    const service = await serviceService.getServiceById(sid);

    res.status(200).json({
      status: "success",
      payload: service,
    });
  } catch (error) {
    if (error.message === "Servicio no encontrado") {
      return res.status(404).json({
        status: "error",
        message: error.message,
      });
    }
    res.status(500).json({
      status: "error",
      message: "Error al obtener el servicio",
    });
  }
};

export const createService = async (req, res) => {
  try {
    const result = await manager.addService(req.body);

    res.status(201).json({
      status: "success",
      payload: result.payload,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al crear el servicio",
    });
  }
};

export const updateService = async (req, res) => {
  try {
    const { sid } = req.params;

    const serviceId = Number(sid);
    if (!Number.isInteger(serviceId) || serviceId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de servicio inválido",
      });
    }

    const result = await manager.updateService(sid, req.body);

    if (result.status === "NotOk") {
      return res.status(404).json({
        status: "error",
        message: "Servicio no encontrado",
      });
    }

    res.status(200).json({
      status: "success",
      payload: result.payload,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al actualizar el servicio",
    });
  }
};

export const deleteService = async (req, res) => {
  try {
    const { sid } = req.params;

    const serviceId = Number(sid);
    if (!Number.isInteger(serviceId) || serviceId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de servicio inválido",
      });
    }

    await serviceService.deleteService(sid);

    res.status(200).json({
      status: "success",
      message: `Servicio ${sid} eliminado`,
    });
  } catch (error) {
    if (error.message === "Servicio no encontrado") {
      return res.status(404).json({
        status: "error",
        message: error.message,
      });
    }
    if (error.message === "El servicio está en una reserva activa") {
      return res.status(409).json({
        status: "error",
        message: error.message,
      });
    }
    res.status(500).json({
      status: "error",
      message: "Error al eliminar el servicio",
    });
  }
};