import Cl_Sobre_ts from "./Cl_Sobre"

export default class Cl_Procesador_ts {
    private acMontoIndividual: number = 0;
    
    constructor() {}

    procesarSobre(sobre: Cl_Sobre_ts): void {
        this.acMontoIndividual += sobre.montoIndividual();
    }

    montoTotal(): number {
        return this.acMontoIndividual;
    }
}