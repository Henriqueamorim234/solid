import Cliente from "../entities/Cliente";
import InMemoryRepository from "../repositories/InMemoryRepository";
import iClienteRepository from "../repositories/interfaces/iClienteRepository";

export default class ClienteController {
  constructor(private repository: iClienteRepository) {}

  adicionaCliente(cliente: Cliente) {
    this.repository.adicionaCliente(cliente);
  }
  listaClientes() {
    return this.repository.listaClientes();
  }
}
