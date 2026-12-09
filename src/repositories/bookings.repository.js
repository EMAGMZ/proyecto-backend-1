import { BookingDao } from "../dao/fileSystem/bookings.fs.dao.js";

export class BookingRepository {
  constructor(dao = new BookingDao()) {
    this.dao = dao;
  }

  getAll() {
    return this.dao.getAll();
  }

  getById(id) {
    return this.dao.getById(id);
  }

  create(data) {
    return this.dao.create(data);
  }

  update(id, data) {
    return this.dao.update(id, data);
  }
}
