import { readFile } from "node:fs/promises";
import path from "node:path";

const PATH = path.join(import.meta.dirname, "..", "data", "services.json");

export class ServiceDao {
    async #readAll() {
    try {
        return JSON.parse(await readFile(PATH, "utf-8"));
    } catch {
        return [];
    }
 }

 async getById(id) {
    const services = await this.#readAll();
    return services.find((service) => service.id === Number(id)) ?? null;
 }
}