import { ServiceDao } from "../dao/fileSystem/services.fs.dao.js";

export class ServiceRepository {
        constructor(dao = new ServiceDao()) {
            this.dao = dao;
        }
        getAll() {
            return this.dao.getAll();
        }
        create(data) {
            return this.dao.create(data);
        }
        update(id, data) {
            return this.dao.update(id, data);
        }
        getById(id) {
            return this.dao.getById(id);
        }
        delete(id) {
            return this.dao.delete(id);
        }
}