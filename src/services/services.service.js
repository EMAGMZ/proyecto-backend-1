import { ServiceRepository } from "../repositories/services.repository.js";
import { BookingRepository } from "../repositories/bookings.repository.js";
import { REQUIRED_FIELDS } from "../config/service.config.js";

export class ServiceService {
  constructor(
    repository = new ServiceRepository(),
    bookingRepository = new BookingRepository(),
  ) {
    this.repository = repository;
    this.bookingRepository = bookingRepository;
  }

  async getServices({ category, available } = {}) {
    let services = await this.repository.getAll();
    if (category) {
      services = services.filter(
        (service) => service.category.toLowerCase() === category.toLowerCase(),
      );
    }
    if (available !== undefined) {
      services = services.filter((service) => service.available === available);
    }
    return services;
  }

  async createService(data) {
    for (const field of REQUIRED_FIELDS) {
      if (data[field] === undefined || data[field] === null) {
        throw new Error(`El campo ${field} esta faltante`);
      }
    }
    const cleanData = {};
    for (const field of REQUIRED_FIELDS) {
      cleanData[field] = data[field];
    }
    return this.repository.create(cleanData);
  }

  async updateService(id, data) {
    const dataToUpdate = {};
    for (const field of REQUIRED_FIELDS) {
      if (data[field] !== undefined) {
        dataToUpdate[field] = data[field];
      }
    }
    const updated = await this.repository.update(id, dataToUpdate);
    if (updated === null) {
      throw new Error("Servicio no encontrado");
    }
    return updated;
  }

  async getServiceById(id) {
    const service = await this.repository.getById(id);
    if (!service) {
      throw new Error("Servicio no encontrado");
    }
    return service;
  }

  async deleteService(id) {
    const service = await this.repository.getById(id);
    if (!service) {
      throw new Error("Servicio no encontrado");
    }
    const bookings = await this.bookingRepository.getAll();
    const enUso = bookings.some(
      (booking) =>
        booking.status !== "cancelled" &&
        booking.services.some((item) => item.service === Number(id)),
    );
    if (enUso) {
      throw new Error("El servicio está en una reserva activa");
    }
    await this.repository.delete(id);
    return service;
  }
}