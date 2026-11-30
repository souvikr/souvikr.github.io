const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2024-11" -> "Nov 2024" */
export function monthYear(value: string): string {
  const [year, month] = value.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** ("2020-09", "2024-11") -> "Sep 2020 – Nov 2024"; a null end reads "now". */
export function period(start: string, end: string | null): string {
  return `${monthYear(start)} – ${end ? monthYear(end) : 'now'}`;
}

export function longDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
