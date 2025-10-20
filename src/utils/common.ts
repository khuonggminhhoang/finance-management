import * as _ from 'lodash';
import moment from 'moment';

export function safeNumber(n: number) {
  return _.isNaN(n) ? 0 : n;
}

export function formatLocalDate(date: Date | string, format: string) {
  return moment(date).format(format);
}

export function formatCurrency(amount: string): string {
  if (amount.startsWith('.')) return `0${amount}`;
  // eslint-disable-next-line prefer-const
  let [numPart, decPart] = String(amount).split('.');
  const arr = numPart.split('');
  const reverseList = _.reverse(arr);
  const chunks = _.chunk(reverseList, 3);
  numPart = chunks
    .map((chunk) => chunk.reverse().join(''))
    .reverse()
    .join(',');

  if (amount.endsWith('.')) return `${numPart}.`;
  return decPart ? [numPart, decPart].join('.') : numPart;
}

export function validateCurrency(currency: string) {
  const rg = /^\d*\.?\d*?$/;
  return rg.test(currency);
}
