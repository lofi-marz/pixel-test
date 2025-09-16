export function groupBy<T, U extends string>(
  list: T[],
  keyGetter: (item: T) => U
) {
  const map = {} as Record<U, T[]>;
  list.forEach((item) => {
    const key = keyGetter(item);
    if (!map[key]) {
      map[key] = [];
    }
    map[key].push(item);
  });
  return map;
}
