import { useEffect, useMemo, useState } from "react";
import Scratch from "../components/Scratch.jsx";
import Dock from "../components/Dock.jsx";
import useCountdown from "../hooks/useCountdown.js";
import { saveToCalendar } from "../utils/calendar.js";
import { content } from "../content.js";
import { useContent, useLang } from "../i18n.jsx";

// Blessing-shower palette: follows the colour theme in content.js
const PETAL_COLORS = content.theme.startsWith("rose")
  ? [
      ["#ffd6e0", "#f48fb1"], // blush pink
      ["#ffe8dc", "#f6c9b8"], // champagne / rose-gold
      ["#f9a8bf", "#c2185b"], // deep rose
      ["#f4b6c8", "#8e1b4f"], // wine
      ["#fff0f4", "#f3c6d3"], // pale pink
    ]
  : content.theme === "royal"
  ? [
      ["#fff6d8", "#e8c868"], // light gold
      ["#f3d9a4", "#d4af37"], // gold
      ["#e8f0ff", "#9db8f0"], // pale blue
      ["#ffffff", "#dfe7fa"], // white
      ["#cfdcff", "#6f8fd8"], // royal blue
    ]
  : [
      ["#fff6d8", "#e8c868"], // light gold
      ["#f3d9a4", "#d4af37"], // gold
      ["#fbe3dc", "#e9b8a6"], // blush
      ["#f6e3c4", "#c98f5a"], // bronze
      ["#fff8ec", "#f3d9a4"], // cream
    ];
const JASMINE = ["#ffffff", "#f6e9ee"];

function Flower({ size, c }) {
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ display: "block", overflow: "visible" }}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="0" cy="-5.5" rx="4" ry="6" fill={c[0]} stroke={c[1]} strokeWidth=".6" transform={`rotate(${r})`} />
      ))}
      <circle r="2.6" fill="#f6c9b8" />
      <circle r="1.2" fill="#e3a06e" />
    </svg>
  );
}

// Section heading for Marriage / Reception: glowing medallion icon + ornamented label
const ICONS = {
  rings: (
    <>
      <circle cx="9" cy="14.5" r="5.5" />
      <circle cx="15" cy="14.5" r="5.5" />
      <path d="M13 6.2 15 3.5l2 2.7-2 2.3z" />
    </>
  ),
  toast: (
    <>
      <g transform="rotate(-14 8 12)"><path d="M5 4.5h6l-.6 4.6a2.4 2.4 0 0 1-4.8 0z" /><path d="M8 11.6V19M5.6 19h4.8" /></g>
      <g transform="rotate(14 16 12)"><path d="M13 4.5h6l-.6 4.6a2.4 2.4 0 0 1-4.8 0z" /><path d="M16 11.6V19M13.6 19h4.8" /></g>
      <path d="M12 .8v2M9.6 1.8l.9 1.1M14.4 1.8l-.9 1.1" />
    </>
  ),
};

function EventTitle({ icon, label }) {
  return (
    <div className="ev-title">
      <div className="ev-medal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[icon]}
        </svg>
      </div>
      <div className="ev-label"><i className="orn l" /><span>{label}</span><i className="orn r" /></div>
    </div>
  );
}

// Event time shown as a glossy badge with a clock icon
function EventTime({ e }) {
  return (
    <div>
      {e.title && <h4>{e.title}</h4>}
      <div className="ev-time">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" />
        </svg>
        {e.time}
      </div>
      {e.note && <p>{e.note}</p>}
    </div>
  );
}

function Side({ p }) {
  return (
    <div className="cp-side">
      <div className="cp-role">{p.role}</div>
      <div className="cp-name">{p.name}</div>
      <div className="cp-rel">{p.rel}</div>
      <div className="cp-parents">{p.parents[0]}<br />{p.parents[1]}</div>
    </div>
  );
}

// Couple photo panel: one combined photo in the background, groom & bride details side by side over it
function Couple({ photo, groom, bride }) {
  return (
    <div className="couple">
      <div className="cp-photo" style={{ "--img": `url(${photo})` }} />
      <div className="cp-info">
        <Side p={groom} />
        <div className="cp-mid"><span>&amp;</span></div>
        <Side p={bride} />
      </div>
    </div>
  );
}

export default function Invite() {
  const c = useContent();
  const { lang } = useLang();
  const i = c.invite;
  const count = useCountdown(new Date(c.countdown.target));
  useEffect(() => { window.scrollTo(0, 0); }, []);

  // "Shower blessings": a burst of petals/confetti that falls for a few seconds
  const [shower, setShower] = useState(0);
  const [copied, setCopied] = useState(false);
  const pieces = useMemo(
    () =>
      shower
        ? Array.from({ length: 64 }, () => {
            const r = Math.random();
            const kind = r < 0.62 ? "petal" : r < 0.84 ? "flower" : "jasmine";
            return {
              kind,
              c: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
              l: Math.random() * 100,                           // start position (vw %)
              x: `${(Math.random() - 0.5) * 160}px`,            // overall drift
              a: `${14 + Math.random() * 26}px`,                // sway width
              w: kind === "petal" ? 12 + Math.random() * 12 : kind === "flower" ? 18 + Math.random() * 12 : 12 + Math.random() * 6,
              d: 4.5 + Math.random() * 3,                       // fall time
              s: Math.random() * 1.8,                           // start delay
              sw: 1.2 + Math.random() * 1.2,                    // sway speed
              fl: 1.4 + Math.random() * 2,                      // flutter speed
            };
          })
        : [],
    [shower]
  );
  useEffect(() => {
    if (!shower) return;
    const t = setTimeout(() => setShower(0), 10000);
    return () => clearTimeout(t);
  }, [shower]);

  const share = async () => {
    const data = { title: c.thanks.share.title, text: c.thanks.share.text, url: window.location.origin + (lang === "te" ? "/?lang=te" : "/") };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* user cancelled */ }
  };

  const petals = useMemo(
    () => Array.from({ length: 14 }, () => ({ l: Math.random() * 100, d: 9 + Math.random() * 10, s: -Math.random() * 15 })),
    []
  );

  return (
    <div className="page">
      {petals.map((p, k) => (
        <span key={k} className="petal" style={{ left: `${p.l}%`, animationDuration: `${p.d}s`, animationDelay: `${p.s}s` }} />
      ))}

      <div className="card"><div className="card-in">

      <div className="ganesh-wrap"><div className="ganesh" style={{ "--img": `url(${c.assets.ganesh})` }} /></div>
        <div className="c-eyebrow">{i.blessing}</div>
        <div className="c-it">{i.families}</div>
        <div className="invited">{i.invited}</div>
        <div className="big">{c.welcome.groom}</div>
        <div className="and">{i.and}</div>
        <div className="big">{c.welcome.bride}</div>
        <div className="knot">{i.knot}</div>

        <Couple photo={i.couplePhoto} groom={i.groom} bride={i.bride} />

        <div className="rule" />
        <EventTitle icon="rings" label={i.marriageLabel} />
        <div className="date">{i.date}</div>
        <div className="ev">
          {i.events.map((e) => <EventTime key={e.time} e={e} />)}
        </div>

        <div className="venue">{i.venueLabel}</div>
        <div className="vname">{i.venueName[0]}<br />{i.venueName[1]}</div>

        <EventTitle icon="toast" label={i.receptionLabel} />
        <div className="date">{i.receptionDate}</div>
        <div className="ev">
          {i.receptionEvents.map((e) => <EventTime key={e.time} e={e} />)}
        </div>

        <div className="venue">{i.venueLabel}</div>
        <div className="vname">{i.ReceptionVenueName[0]}<br />{i.ReceptionVenueName[1]}</div>
      </div></div>

      <div className="sec">
        <div className="c-eyebrow">{c.reveal.eyebrow}</div>
        <h2>{c.reveal.title}</h2>
        <Scratch />
        <div className="count">
          {count.map(([l, v]) => (<div className="cell" key={l}><b>{v}</b><span>{l}</span></div>))}
        </div>
      </div>

      <div className="venue-card">
        <div className="c-eyebrow">{c.venue.eyebrow}</div>
        <div className="vc-title">{c.venue.title}</div>
        <div className="vc-addr">{c.venue.address}</div>
        <div className="vc-times">{c.venue.times}</div>
        <div className="btns">
          <a className="btn solid" href={c.mapsUrl} target="_blank" rel="noreferrer">{c.venue.mapsLabel}</a>
          <button className="btn" onClick={() => saveToCalendar(c.venue.calendar, "wedding.ics")}>{c.venue.calendarLabel}</button>
        </div>
      </div>

      <div className="venue-card">
        <div className="c-eyebrow">{c.receptionVenue.eyebrow}</div>
        <div className="vc-title">{c.receptionVenue.title}</div>
        <div className="vc-addr">{c.receptionVenue.address}</div>
        <div className="vc-times">{c.receptionVenue.times}</div>
        <div className="btns">
          <a className="btn solid" href={c.receptionMapsUrl} target="_blank" rel="noreferrer">{c.receptionVenue.mapsLabel}</a>
          <button className="btn" onClick={() => saveToCalendar(c.receptionVenue.calendar, "reception.ics")}>{c.receptionVenue.calendarLabel}</button>
        </div>
      </div>

      <div className="sec" style={{ marginTop: 0 }}>
        <div className="thanks">{c.thanks.title}</div>
        <div className="thanks-sub">{c.thanks.text}</div>
        <div className="btns">
          <button className="btn grad" onClick={() => setShower((n) => n + 1)}>{c.thanks.blessingsLabel}</button>
          <button className="btn white" onClick={share}>{copied ? c.thanks.copiedLabel : c.thanks.shareLabel}</button>
        </div>
        <div className="footer-names">{c.thanks.footer}</div>
      </div>

      {pieces.length > 0 && (
        <div className="shower" aria-hidden="true">
          {pieces.map((p, k) => (
            <i key={`${shower}-${k}`} style={{ left: `${p.l}%`, "--x": p.x, "--a": p.a,
              animationDuration: `${p.d}s`, animationDelay: `${p.s}s` }}>
              <b style={{ animationDuration: `${p.sw}s` }}>
                <span style={{ animationDuration: `${p.fl}s` }}>
                  {p.kind === "petal"
                    ? <em className="pt" style={{ width: p.w, height: p.w * 1.25, "--c1": p.c[0], "--c2": p.c[1] }} />
                    : <Flower size={p.w} c={p.kind === "jasmine" ? JASMINE : p.c} />}
                </span>
              </b>
            </i>
          ))}
        </div>
      )}

      <Dock />
    </div>
  );
}
