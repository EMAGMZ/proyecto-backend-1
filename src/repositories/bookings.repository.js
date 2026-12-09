import { BookingDao } from "../dao/fileSystem/bookings.fs.dao.js";

export class BookingRepository {
  constructor(dao = new BookingDao()) {
    this.dao = dao;
  }

  getAll() {
    return this.dao.getAll();
  }
}
