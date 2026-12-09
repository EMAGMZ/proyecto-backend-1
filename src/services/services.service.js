import { ServiceRepository } from "../repositories/services.repository.js";
import { BookingRepository } from "../repositories/bookings.repository.js";

export class ServiceService {
  constructor(
    repository = new ServiceRepository(),
    bookingRepository = new BookingRepository(),
  ) {
    this.repository = repository;
    this.bookingRepository = bookingRepository;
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