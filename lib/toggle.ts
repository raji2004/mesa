/** The list with `item` added, or removed if it was already there. */
export const toggle = <T>(list: T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
