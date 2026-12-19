type Reading = { title: string; date?: string; href: string };

export function orderReadings<T extends Reading>(items: T[], today: string): T[] {
  return items.filter(item => !item.date || item.date <= today)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.href.localeCompare(b.href, "en"));
}

export function latestReadings<T extends Reading>(items: T[]) {
  return items.filter((item): item is T & { date: string } => Boolean(item.date)).slice(0, 3);
}

// A single long title or excerpt should not enlarge every other row in the archive.
export function readingGroups<T extends Reading>(items: T[], description: (item: T) => string) {
  const groups: T[][] = [];
  let regular: T[] = [];
  for (const item of items) {
    if (item.title.length > 120 || description(item).length > 240) {
      groups.push([item]);
      regular = [];
    } else {
      if (!regular.length) groups.push(regular);
      regular.push(item);
    }
  }
  return groups;
}
