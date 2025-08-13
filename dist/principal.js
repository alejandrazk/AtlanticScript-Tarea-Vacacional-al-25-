import Cl_TodosLosSobres_ts from "./Cl_TodosLosSobres.js";
import Cl_Sobre_ts from "./Cl_Sobre.js";
const todosSobres = new Cl_TodosLosSobres_ts();
const sobre1 = new Cl_Sobre_ts(10, 5);
const sobre2 = new Cl_Sobre_ts(20, 2);
const sobre3 = new Cl_Sobre_ts(100, 4);
const sobre4 = new Cl_Sobre_ts(50, 3);
todosSobres.procesarSobre(sobre1);
todosSobres.procesarSobre(sobre2);
todosSobres.procesarSobre(sobre3);
todosSobres.procesarSobre(sobre4);
const mT = todosSobres.montoTotal();
const salida = document.getElementById("salida");
if (salida) {
    salida.innerHTML = `
        <br>El sobre Nº1 tiene $${sobre1.montoIndividual()}
        <br>El sobre Nº2 tiene $${sobre2.montoIndividual()}
        <br>El sobre Nº3 tiene $${sobre3.montoIndividual()}
        <br>El sobre Nº4 tiene $${sobre4.montoIndividual()}
        <br>El total entre todos los sobres es de $${mT.toFixed(0)}
    `;
}
//# sourceMappingURL=principal.js.map