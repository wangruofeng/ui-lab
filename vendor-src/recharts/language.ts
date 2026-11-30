export const english = new URLSearchParams(location.search).get('lang') === 'en';

export function label(chinese: string, original: string) {
  return english ? original : chinese;
}
