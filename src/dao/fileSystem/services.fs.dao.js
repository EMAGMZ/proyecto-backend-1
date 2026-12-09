import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const PATH = path.join(import.meta.dirname, "..", "..", "data", "services.json");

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

 async getAll() {
    return this.#readAll();
 }

 async create(data) {
    const services = await this.#readAll();
    const id = services.length > 0 ? Math.max(...services.map((service) => service.id)) + 1 : 1;
    const newService = { ...data, id };
    services.push(newService);
    await writeFile(PATH, JSON.stringify(services, null, 2));
    return newService;
 }

 async update(id, data) {
    const services = await this.#readAll();
    const index = services.findIndex((service) => service.id === Number(id));
    if (index === -1) {
      return null;
    }
    services[index] = { ...services[index], ...data };
    await writeFile(PATH, JSON.stringify(services, null, 2));
    return services[index];
 }

 async delete(id) {
    const services = await this.#readAll();
    const filtered = services.filter((service) => service.id !== Number(id));
    await writeFile(PATH, JSON.stringify(filtered, null, 2));
 }
}