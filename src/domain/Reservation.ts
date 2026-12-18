import { Periode } from "./Periode";
import { Montant } from "./Montant";

export enum StatusReservation {
    CONFIRMEE = 'CONFIRMEE',
    ANNULEE = 'ANNULEE',
}

export class Reservation {
    private _status: StatusReservation = StatusReservation.CONFIRMEE;

    constructor(
        readonly id: string,
        readonly clientId: string,
        readonly vehiculeId: string,
        readonly periode: Periode,
        readonly montant: Montant,
    ) {}

    get status(): StatusReservation {
        return this._status;
    }

    estActive(): boolean {
        return this._status === StatusReservation.CONFIRMEE;
    }

    annuler(): void {
        if (!this.estActive()){
            throw new Error('Cette reservation est déjà annulée');
        }
        this._status = StatusReservation.ANNULEE;
    }
}