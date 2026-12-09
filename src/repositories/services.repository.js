import { ServiceDao } from "../dao/fileSystem/services.fs.dao.js";

export class ServiceRepository {
        constructor(dao = new ServiceDao()) {
            this.dao = dao;
        }
        getById(id) {
            return this.dao.getById(id);
        }
        delete(id) {
            return this.dao.delete(id);
        }
}