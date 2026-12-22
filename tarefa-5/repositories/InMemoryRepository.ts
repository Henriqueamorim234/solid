import Cliente from "../entities/Cliente";
import iClienteRepository from "./interfaces/iClienteRepository";

export default class InMemoryRepository implements iClienteRepository {
  private db: Cliente[];

  constructor() {
    this.db = [];
  }

  adicionaCliente(cliente: Cliente) {
    this.db.push(cliente);
  }
  listaClientes() {
    return this.db;
  }
}
