import { BookingService } from "../services/bookings.service.js";

const bookingService = new BookingService();

export const createBooking = async (req, res) => {
  try {
    const booking = await bookingService.createBooking(req.body ?? {});
    res.status(201).json({ status: "success", payload: booking });
  } catch (error) {
    if (error.message.startsWith("El campo")) {
      return res.status(400).json({ status: "error", message: error.message });
    }
    res.status(500).json({ status: "error", message: "Error al crear la reserva" });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const { bid } = req.params;

    const bookingId = Number(bid);
    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de reserva inválido",
      });
    }

    const booking = await bookingService.getBookingById(bid);

    res.status(200).json({
      status: "success",
      payload: booking,
    });
  } catch (error) {
    if (error.message === "Reserva no encontrada") {
      return res.status(404).json({
        status: "error",
        message: "Reserva no encontrada",
      });
    }
    res.status(500).json({
      status: "error",
      message: "Error al obtener la reserva",
    });
  }
};

export const addServiceToBooking = async (req, res) => {
  try {
    const { bid, sid } = req.params;

    const bookingId = Number(bid);
    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de reserva inválido",
      });
    }

    const serviceId = Number(sid);
    if (!Number.isInteger(serviceId) || serviceId <= 0) {
      return res.status(400).json({
        status: "error",
        message: "Id de servicio inválido",
      });
    }

    const booking = await bookingService.addServiceToBooking(bid, sid);
    res.status(200).json({
      status: "success",
      payload: booking,
    });
  } catch (error) {
    if (error.message === "Servicio no encontrado") {
      return res.status(404).json({
        status: "error",
        message: "Servicio no encontrado",
      });
    }
    if (error.message === "Reserva no encontrada") {
      return res.status(404).json({
        status: "error",
        message: "Reserva no encontrada",
      });
    }
    res.status(500).json({
      status: "error",
      message: "Error al agregar el servicio a la reserva",
    });
  }
};
