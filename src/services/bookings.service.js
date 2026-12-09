import { BookingRepository } from "../repositories/bookings.repository.js";
import { ServiceRepository } from "../repositories/services.repository.js";

const REQUIRED_BOOKING_FIELDS = [
  "clientName",
  "clientEmail",
  "date",
  "time",
  "status",
];

export class BookingService {
  constructor(
    bookingRepository = new BookingRepository(),
    serviceRepository = new ServiceRepository(),
  ) {
    this.bookingRepository = bookingRepository;
    this.serviceRepository = serviceRepository;
  }

  async createBooking(data) {
    for (const field of REQUIRED_BOOKING_FIELDS) {
      if (data[field] === undefined || data[field] === null) {
        throw new Error(`El campo ${field} esta faltante`);
      }
      if (typeof data[field] !== "string") {
        throw new Error(`El campo ${field} debe ser texto`);
      }
    }
    const cleanData = {};
    for (const field of REQUIRED_BOOKING_FIELDS) {
      cleanData[field] = data[field];
    }
    return this.bookingRepository.create({ ...cleanData, services: [] });
  }

  async getBookingById(id) {
    const booking = await this.bookingRepository.getById(id);
    if (booking === null) {
      throw new Error("Reserva no encontrada");
    }
    return booking;
  }

  async addServiceToBooking(bid, sid) {
    const service = await this.serviceRepository.getById(sid);
    if (service === null) {
      throw new Error("Servicio no encontrado");
    }
    const booking = await this.bookingRepository.getById(bid);
    if (booking === null) {
      throw new Error("Reserva no encontrada");
    }
    const services = booking.services.map((item) => ({ ...item }));
    const item = services.find((item) => item.service === Number(sid));
    if (item) {
      item.quantity = item.quantity + 1;
    } else {
      services.push({ service: Number(sid), quantity: 1 });
    }
    return this.bookingRepository.update(bid, { services });
  }
}
