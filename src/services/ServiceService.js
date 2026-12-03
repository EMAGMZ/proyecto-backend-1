import { ServiceRepository } from "../repository/ServiceRepository.js";

export class ServiceService {
  constructor(repository = new ServiceRepository()) {
    this.repository = repository;
  }

  async getServiceById(id) {
    const service = await this.repository.getById(id);
    if (!service) {
      throw new Error("Servicio no encontrado");
    }
    return service;
  }
}