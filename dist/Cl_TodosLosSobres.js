export default class Cl_Procesador_ts {
    acMontoIndividual = 0;
    constructor() { }
    procesarSobre(sobre) {
        this.acMontoIndividual += sobre.montoIndividual();
    }
    montoTotal() {
        return this.acMontoIndividual;
    }
}
//# sourceMappingURL=Cl_TodosLosSobres.js.map