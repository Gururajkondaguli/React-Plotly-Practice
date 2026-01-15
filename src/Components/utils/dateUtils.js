export function parseMonthYear(value) {
  if (!value) return value;

  const [mon, yr] = value.split("-");
  const year = 2000 + Number(yr);

  const monthMap = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  };

  return new Date(year, monthMap[mon], 1);
}
