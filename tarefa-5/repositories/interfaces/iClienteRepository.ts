import Cliente from "../../entities/Cliente";

export default interface iClienteRepository {
  adicionaCliente(cliente: Cliente): void;
  listaClientes(): Cliente[];
}
