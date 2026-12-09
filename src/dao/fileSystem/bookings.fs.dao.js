import { readFile } from "node:fs/promises";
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
}
