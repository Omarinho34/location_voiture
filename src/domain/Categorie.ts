import { Montant } from './Montant';

export class Categorie{
    constructor(
        readonly id: string,
        readonly nom: string,
        readonly tarifJournalier: Montant,
    ) {}

    
}