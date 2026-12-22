import CalculaSalario from "./calculoSalario";
import Colaborador from "./Colaborador";

export default class Pagamento {
  constructor(private servisoCalculaSalario: CalculaSalario) {}
  pagar(colaborador: Colaborador) {
    const salarioColaborador = this.servisoCalculaSalario.calcular(
      colaborador.cargo,
    );
    colaborador.saldo = salarioColaborador;
  }
}
