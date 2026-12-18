import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Montant } from '../src/domain/Montant';
import { Periode } from '../src/domain/Periode';
import { Reservation } from '../src/domain/Reservation';

function creerReservation() {
  const periode = new Periode(new Date('2027-01-01'), new Date('2027-01-03'));
  return new Reservation('r1', 'c1', 'v1', periode, new Montant(10000));
}

test('une nouvelle réservation est active', () => {
  assert.equal(creerReservation().estActive(), true);
});

test('on peut annuler une réservation', () => {
  const reservation = creerReservation();
  reservation.annuler();
  assert.equal(reservation.estActive(), false);
});

test('on ne peut pas annuler deux fois', () => {
  const reservation = creerReservation();
  reservation.annuler();
  assert.throws(() => reservation.annuler());
});