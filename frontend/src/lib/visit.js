const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

const slots = [
  { label: "As soon as possible", until: 19 * 60 + 30 },
  { label: "10 AM – 1 PM", until: 10 * 60 },
  { label: "1 PM – 4 PM", until: 13 * 60 },
  { label: "4 PM – 7 PM", until: 16 * 60 },
  { label: "7 PM – 9 PM", until: 19 * 60 },
];

export function visitOptions(now = new Date()) {
  const { year, month, day, hour, minute } = Object.fromEntries(
    clock.formatToParts(now).map(part => [part.type, part.value])
  );
  const minutes = Number(hour) * 60 + Number(minute);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.UTC(+year, +month - 1, +day + index));
    return {
      date: date.toISOString().slice(0, 10),
      label: index === 0 ? "Today" : index === 1 ? "Tomorrow" :
        date.toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
      day: date.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }),
      slots: slots.filter((slot, i) => index ? i !== 0 : minutes < slot.until).map(s => s.label),
    };
  }).filter(option => option.slots.length);
}
