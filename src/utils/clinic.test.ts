import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  PATIENT_REVIEWS,
  buildDirectionsUrl,
  buildWhatsAppUrl,
  formatRupee,
  getClinicStatus,
} from './clinic';

test('formatRupee formats Indian rupee amounts accurately', () => {
  assert.equal(formatRupee(300), '₹300');
  assert.equal(formatRupee(600), '₹600');
  assert.equal(formatRupee(3000), '₹3,000');
});

test('buildWhatsAppUrl uses clinic digits and encodes custom or default messages', () => {
  const defaultUrl = buildWhatsAppUrl();
  assert.equal(
    defaultUrl,
    'https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20book%20a%20dental%20appointment.'
  );

  const customUrl = buildWhatsAppUrl('Hi, I need a dental checkup.');
  assert.ok(customUrl.startsWith('https://wa.me/919876543210?text='));
  assert.ok(customUrl.includes('dental%20checkup'));
});

test('buildDirectionsUrl encodes clinic address for Google Maps', () => {
  const url = buildDirectionsUrl(CLINIC_INFO.fullAddress);
  assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='));
  assert.ok(url.includes('Chinsurah'));
  assert.ok(url.includes('712101'));
});

test('clinic has all 6 requested services with exact starting prices and 3 reviews', () => {
  assert.equal(CLINIC_SERVICES.length, 6);
  const priceById = Object.fromEntries(CLINIC_SERVICES.map((s) => [s.id, s.priceAmount]));
  assert.equal(priceById.cleaning, 600);
  assert.equal(priceById.filling, 800);
  assert.equal(priceById.rct, 3000);
  assert.equal(priceById.braces, 300);
  assert.equal(priceById.kids, 300);
  assert.equal(priceById.extraction, 500);
  assert.equal(PATIENT_REVIEWS.length, 3);
});

test('getClinicStatus accurately reports IST schedule windows', () => {
  // Helper: construct a Date from IST wall clock (UTC = IST - 5:30)
  const fromIST = (isoLocal: string) => new Date(`${isoLocal}+05:30`);

  // Monday 10:30 AM IST -> open morning
  assert.deepEqual(getClinicStatus(fromIST('2027-01-04T10:30:00')), {
    isOpen: true,
    label: 'Open now',
    detail: 'Morning session until 1:30 PM',
  });

  // Monday 2:00 PM IST -> afternoon break
  assert.deepEqual(getClinicStatus(fromIST('2027-01-04T14:00:00')), {
    isOpen: false,
    label: 'Afternoon break',
    detail: 'Reopens today at 5:00 PM',
  });

  // Wednesday 7:15 PM IST -> open evening
  assert.deepEqual(getClinicStatus(fromIST('2027-01-06T19:15:00')), {
    isOpen: true,
    label: 'Open now',
    detail: 'Evening session until 9:00 PM',
  });

  // Saturday 9:30 PM IST -> closed, opens Monday
  assert.deepEqual(getClinicStatus(fromIST('2027-01-02T21:30:00')), {
    isOpen: false,
    label: 'Closed for the day',
    detail: 'Opens Monday at 10:00 AM',
  });

  // Sunday 11:00 AM IST -> closed
  assert.deepEqual(getClinicStatus(fromIST('2027-01-03T11:00:00')), {
    isOpen: false,
    label: 'Closed today',
    detail: 'Opens Monday at 10:00 AM',
  });
});
