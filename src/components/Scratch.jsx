import { useEffect, useRef, useState } from "react";
import { content as base } from "../content.js";
import { useContent } from "../i18n.jsx";

export default function Scratch() {
  const content = useContent();
  const { cover, hint } = content.reveal;
  const ref = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const { width: w, height: h } = c.getBoundingClientRect();
    // draw at the screen's pixel density so the text is sharp on phones
    const dpr = window.devicePixelRatio || 1;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);
    const rose = base.theme.startsWith("rose");
    let scratched = false;

    const drawCover = () => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      (rose ? ["#e8a9a0", "#ffe3d6", "#f6c9b8", "#fff4ee", "#d98f9f"] : ["#c9a85c", "#f6e7a3", "#d4af37", "#fff6c4", "#b8892a"])
        .forEach((s, i) => g.addColorStop(i / 4, s));
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = rose ? "#5b1236" : base.theme === "royal" ? "#0f1f4d" : "#2a2622"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      // big, readable text that fits the card width
      let big = Math.round(Math.min(28, Math.max(20, w * 0.066)));
      ctx.font = `700 ${big}px Montserrat, sans-serif`;
      while (ctx.measureText(cover).width > w - 28 && big > 14) {
        big -= 1; ctx.font = `700 ${big}px Montserrat, sans-serif`;
      }
      ctx.fillText(cover, w / 2, h / 2 - big * 0.55);
      const small = Math.round(Math.min(18, Math.max(15, w * 0.044)));
      ctx.font = `500 ${small}px Montserrat, sans-serif`;
      ctx.fillText(hint, w / 2, h / 2 + big * 0.85);
    };
    drawCover();
    // redraw once the web font has loaded (unless the guest already started scratching)
    document.fonts?.ready.then(() => { if (!scratched) drawCover(); });
    // Telugu letters use their own font: load it for the canvas, then redraw
    document.fonts?.load(`700 20px Montserrat`, cover).then(() => { if (!scratched) drawCover(); }).catch(() => {});

    let down = false;
    const erase = (e) => {
      if (!down) return;
      const r = c.getBoundingClientRect();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(e.clientX - r.left, e.clientY - r.top, 20, 0, Math.PI * 2);
      ctx.fill();
    };
    const check = () => {
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      let clear = 0;
      for (let i = 3; i < d.length; i += 16) if (d[i] === 0) clear++;
      if (clear / (d.length / 16) > 0.45) setDone(true);
    };
    const pd = (e) => { down = true; scratched = true; erase(e); };
    const pu = () => { if (down) { down = false; check(); } };
    c.addEventListener("pointerdown", pd);
    c.addEventListener("pointermove", erase);
    window.addEventListener("pointerup", pu);
    return () => {
      c.removeEventListener("pointerdown", pd);
      c.removeEventListener("pointermove", erase);
      window.removeEventListener("pointerup", pu);
    };
  }, [cover, hint]);

  return (
    <div className="scratch">
      <div className="lbl">{content.reveal.label}</div>
      <div className="time">{content.reveal.time}</div>
      <div className="note">{content.reveal.note}</div>
      <canvas ref={ref} style={{ width: "100%", height: "100%", display: done ? "none" : "block" }} />
    </div>
  );
}
