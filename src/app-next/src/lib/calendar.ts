/** Returns the ISO dates of the Monday–Sunday week containing the given ISO date. */
export function weekDays(date: string): string[] {
  const day = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) throw new Error('Fecha inválida');
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => {
    const result = new Date(day);
    result.setUTCDate(day.getUTCDate() + index);
    return result.toISOString().slice(0, 10);
  });
}
