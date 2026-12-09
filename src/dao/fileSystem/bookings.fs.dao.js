import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const PATH = path.join(import.meta.dirname, "..", "..", "data", "bookings.json");

export class BookingDao {
  async #readAll() {
    try {
      return JSON.parse(await readFile(PATH, "utf-8"));
    } catch {
      return [];
    }
  }

  async getAll() {
    return this.#readAll();
  }

  async getById(id) {
    const bookings = await this.#readAll();
    return bookings.find((booking) => booking.id === Number(id)) ?? null;
  }

  async create(data) {
    const bookings = await this.#readAll();
    const id =
      bookings.length > 0
        ? Math.max(...bookings.map((booking) => booking.id)) + 1
        : 1;
    const newBooking = { ...data, id };
    bookings.push(newBooking);
    await writeFile(PATH, JSON.stringify(bookings, null, 2));
    return newBooking;
  }

  async update(id, data) {
    const bookings = await this.#readAll();
    const index = bookings.findIndex((booking) => booking.id === Number(id));
    if (index === -1) {
      return null;
    }
    bookings[index] = { ...bookings[index], ...data };
    await writeFile(PATH, JSON.stringify(bookings, null, 2));
    return bookings[index];
  }
}
