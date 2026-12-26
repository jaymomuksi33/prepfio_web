/** "$39.00" reads "$39" on the price cards, as designed; a price with cents keeps them. */
export function cardPrice(price: string): string {
  return price.replace(/\.00$/, '');
}

/** Names as a sentence lists them: "A", "A and B", "A, B and C". */
export function listed(names: readonly string[]): string {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

/** A small count as a sentence writes it. */
export function inWords(count: number): string {
  return WORDS[count] ?? String(count);
}
