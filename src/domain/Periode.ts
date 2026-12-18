const UN_JOUR = 24* 60 * 1000;

export class Periode {
    constructor (private readonly debut: Date, private readonly fin: Date) {
        if (!(fin > debut)){
            throw new Error('La date de fin doit être supérieure à la date de début');
        }
    }

    nombreDeJours(): number {
        return Math.ceil((this.fin.getTime() - this.debut.getTime()) / UN_JOUR);
    }

    chevauche(autre: Periode): boolean {
        return this.debut < autre.fin && autre.debut < this.fin;
    }
}