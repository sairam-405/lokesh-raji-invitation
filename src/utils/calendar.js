import { content } from "../content.js";

export function saveToCalendar(cal = content.venue.calendar, filename = "wedding.ics") {
  const start = new Date(cal.start);
  const end = new Date(start.getTime() + cal.durationHours * 3600e3);
  const f = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const esc = (s) => s.replace(/,/g, "\\,");
  const { summary, location, description } = cal;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
    `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
    `SUMMARY:${esc(summary)}`, `LOCATION:${esc(location)}`, `DESCRIPTION:${esc(description)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = filename;
  a.click();
}
