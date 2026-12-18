export class Montant {
    constructor(readonly centimes: number) {
        if(!Number.isInteger(centimes) || centimes < 0) {
            throw new Error('Le montant doit être un entier positif');
        }
    }

    multiplier(facteur: number): Montant {
        return new Montant(this.centimes * facteur);
    }
}