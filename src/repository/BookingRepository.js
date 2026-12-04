import { BookingDao } from "../dao/BookingDao.js";

export class BookingRepository {
  constructor(dao = new BookingDao()) {
    this.dao = dao;
  }

  getAll() {
    return this.dao.getAll();
  }
}
