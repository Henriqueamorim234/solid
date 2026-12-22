import Colaborador from "./Colaborador";
import QuadroColaboradores from "./quadroColaboradores";
import { Cargos } from "./enum/cargos";
import CalculaSalario from "./calculoSalario";
import GeraRelatorio from "./geraRelatorio";
import Pagamento from "./pagamento";

const quadroColaboradores = new QuadroColaboradores();
const calculoSalario = new CalculaSalario();
const geradorDeRelatorio = new GeraRelatorio(
  quadroColaboradores.colaboradores,
  calculoSalario,
);
const pagamento = new Pagamento(calculoSalario);

const colaborador1 = new Colaborador("José", Cargos.Estagiario);
const colaborador2 = new Colaborador("Maria", Cargos.Junior);
const colaborador3 = new Colaborador("João", Cargos.Pleno);

quadroColaboradores.contratarColaborador(colaborador1);
quadroColaboradores.contratarColaborador(colaborador2);
quadroColaboradores.contratarColaborador(colaborador3);

console.log(geradorDeRelatorio.gerarJson());

console.log(colaborador1);
pagamento.pagar(colaborador1);
console.log(colaborador1);
