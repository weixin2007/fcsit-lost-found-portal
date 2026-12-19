/* Hand-drawn style inline SVG art: 4 mascots, 12 item cartoons, line icons, cursors.
   Rules: 2.5px ink outline, 2 flat fills + blush dot, dot eyes, no gradients, no shading. */
(function () {
  const INK = "#2A1B4A", V = "#7C5CFF", M = "#37D6AA", SU = "#FFC94D", R = "#FF8FA3", W = "#FFFFFF", P = "#FBF7FF";
  const st = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;

  function face(x, y, s = 1, blush = R) {
    const e = 6.5 * s, r = 2.5 * s;
    return `<circle cx="${x - e}" cy="${y}" r="${r}" fill="${INK}"/>` +
      `<circle cx="${x + e}" cy="${y}" r="${r}" fill="${INK}"/>` +
      `<path d="M${x - 3.6 * s} ${y + 4.6 * s} q${3.6 * s} ${3.8 * s} ${7.2 * s} 0" fill="none" ${st}/>` +
      `<circle cx="${x - 11.5 * s}" cy="${y + 5 * s}" r="${3 * s}" fill="${blush}"/>` +
      `<circle cx="${x + 11.5 * s}" cy="${y + 5 * s}" r="${3 * s}" fill="${blush}"/>`;
  }
  // thick coloured strap with ink outline (double stroke)
  const strap = (d, color, w = 6) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const wrap = (vb, inner, label, cls = "art") =>
    `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;

  /* ---------------- ITEM CARTOONS (viewBox 0 0 120 120) ---------------- */
  const items = {
    card: [`<rect x="14" y="30" width="92" height="62" rx="10" fill="${W}" ${st}/>
      <path d="M24 30 h72 a10 10 0 0 1 10 10 v8 h-92 v-8 a10 10 0 0 1 10 -10z" fill="${V}" ${st}/>
      <rect x="24" y="56" width="24" height="28" rx="5" fill="${SU}" ${st}/>
      <circle cx="36" cy="66" r="4.5" fill="${W}" ${st}/>
      <path d="M29 80 q7 -8 14 0" fill="none" ${st}/>
      ${face(78, 66, 1)}`, "Student smart card"],
    calc: [`<rect x="30" y="14" width="60" height="92" rx="12" fill="${V}" ${st}/>
      <rect x="39" y="24" width="42" height="24" rx="5" fill="${M}" ${st}/>
      ${face(60, 34, 0.75, W)}
      ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${39 + c * 15}" y="${58 + r * 14}" width="11" height="9" rx="3" fill="${c === 2 && r === 2 ? SU : W}" ${st}/>`).join("")).join("")}`, "Calculator"],
    earbuds: [`<circle cx="44" cy="36" r="10" fill="${W}" ${st}/><path d="M44 46 v12" ${st}/>
      <circle cx="76" cy="36" r="10" fill="${W}" ${st}/><path d="M76 46 v12" ${st}/>
      <rect x="22" y="44" width="76" height="58" rx="26" fill="${W}" ${st}/>
      <path d="M22 66 h76" ${st}/>
      <circle cx="60" cy="56" r="3.5" fill="${M}" ${st}/>
      ${face(60, 82, 1)}`, "Earbuds case"],
    book: [`<rect x="34" y="20" width="58" height="84" rx="6" fill="${W}" ${st}/>
      <rect x="26" y="16" width="58" height="86" rx="7" fill="${SU}" ${st}/>
      <rect x="26" y="16" width="13" height="86" rx="6" fill="${V}" ${st}/>
      <rect x="47" y="30" width="30" height="13" rx="3" fill="${W}" ${st}/>
      <path d="M52 36.5 h20" ${st}/>
      ${face(62, 70, 1)}`, "Textbook"],
    kit: [`<rect x="22" y="44" width="16" height="16" rx="3" fill="${W}" ${st}/>
      <rect x="32" y="32" width="76" height="58" rx="8" fill="${M}" ${st}/>
      <rect x="66" y="46" width="28" height="18" rx="3" fill="${INK}"/>
      ${[0, 1, 2, 3].map(i => `<path d="M${70 + i * 7} 46 v-5 M${70 + i * 7} 64 v5" ${st}/>`).join("")}
      <circle cx="40" cy="40" r="2.5" fill="${P}" ${st}/><circle cx="100" cy="82" r="2.5" fill="${P}" ${st}/>
      ${face(54, 72, 0.9, W)}
      ${strap("M108 74 q14 4 8 22", R, 3)}`, "Arduino IoT kit"],
    bottle: [`<path d="M38 34 h44 l-6 66 a8 8 0 0 1 -8 7 h-16 a8 8 0 0 1 -8 -7z" fill="${W}" ${st}/>
      <rect x="34" y="18" width="52" height="16" rx="6" fill="${V}" ${st}/>
      <path d="M41 50 h38" ${st}/>
      ${face(60, 72, 1)}`, "Tumbler bottle"],
    usb: [`<rect x="44" y="12" width="32" height="30" rx="3" fill="${W}" ${st}/>
      <rect x="51" y="20" width="7" height="7" fill="${INK}"/><rect x="62" y="20" width="7" height="7" fill="${INK}"/>
      <rect x="34" y="40" width="52" height="68" rx="12" fill="${SU}" ${st}/>
      <circle cx="60" cy="96" r="4" fill="${W}" ${st}/>
      ${face(60, 68, 1)}`, "USB flash drive"],
    keys: [`<circle cx="38" cy="36" r="16" fill="none" ${st}/>
      <rect x="14" y="46" width="22" height="28" rx="6" fill="${M}" ${st}/>
      <circle cx="25" cy="52" r="2.5" fill="${P}" ${st}/>
      <rect x="66" y="70" width="13" height="38" rx="3" fill="${SU}" ${st}/>
      <path d="M79 84 h8 v6 h-8 M79 96 h11 v6 h-11" fill="${SU}" ${st}/>
      <circle cx="72" cy="54" r="22" fill="${SU}" ${st}/>
      <circle cx="72" cy="42" r="4.5" fill="${P}" ${st}/>
      <path d="M52 40 l-4 -4" ${st}/>
      ${face(72, 58, 0.95)}`, "Keychain"],
    notes: [`<rect x="22" y="28" width="66" height="80" rx="6" fill="${W}" ${st} transform="rotate(-7 55 68)"/>
      <rect x="32" y="18" width="66" height="84" rx="6" fill="${W}" ${st}/>
      <path d="M42 34 h46 M42 44 h36" ${st}/>
      ${strap("M88 10 v20 q0 6 -6 6 q-6 0 -6 -6 v-14", V, 2.5)}
      ${face(65, 74, 1)}`, "Notes pack"],
    mouse: [`${strap("M60 22 q0 -14 16 -14 h20", INK, 1)}
      <rect x="32" y="22" width="56" height="88" rx="28" fill="${W}" ${st}/>
      <path d="M60 22 v28 M32 52 h56" ${st}/>
      <rect x="56" y="30" width="8" height="14" rx="4" fill="${V}" ${st}/>
      ${face(60, 78, 1)}`, "Wireless mouse"],
    box: [`<path d="M20 44 l40 -16 l40 16 v48 l-40 16 l-40 -16z" fill="${SU}" ${st}/>
      <path d="M20 44 l40 16 l40 -16 M60 60 v48" fill="none" ${st}/>
      <path d="M40 36 l40 16 v12" fill="none" stroke="${V}" stroke-width="7" stroke-linecap="round"/>
      ${face(40, 76, 0.85)}`, "Parcel"],
    tag: [`<path d="M30 30 h46 l20 20 v50 a6 6 0 0 1 -6 6 h-60 a6 6 0 0 1 -6 -6 v-64 a6 6 0 0 1 6 -6z" fill="${W}" ${st}/>
      <circle cx="80" cy="44" r="5" fill="${P}" ${st}/>
      ${strap("M80 44 q20 -20 28 -34", R, 3)}
      <path d="M38 50 h26" ${st}/>
      ${face(58, 78, 1)}`, "Item tag"],
  };

  /* ---------------- MASCOTS (viewBox 0 0 150 170) ---------------- */
  const mascots = {
    loupe: [`${strap("M94 94 L124 128", V, 12)}
      <path d="M52 104 l-8 26 h-13" fill="none" ${st}/>
      <path d="M76 104 l8 26 h13" fill="none" ${st}/>
      <path d="M24 66 q-16 -4 -17 -22" fill="none" ${st}/><circle cx="7" cy="41" r="5.5" fill="${W}" ${st}/>
      <circle cx="64" cy="62" r="44" fill="${V}" ${st}/>
      <circle cx="64" cy="62" r="31" fill="${W}" ${st}/>
      <path d="M44 48 q5 -9 15 -11" fill="none" stroke="${V}" stroke-width="3" stroke-linecap="round"/>
      ${face(64, 66, 1.5)}`, "Loupe the magnifying glass"],
    kiko: [`${strap("M36 2 L75 54 L114 2", V, 6)}
      <circle cx="75" cy="58" r="7" fill="none" ${st}/>
      <rect x="67" y="104" width="16" height="54" rx="4" fill="${SU}" ${st}/>
      <path d="M83 128 h11 v8 h-11 M83 142 h15 v8 h-15" fill="${SU}" ${st}/>
      <circle cx="75" cy="88" r="28" fill="${SU}" ${st}/>
      <circle cx="75" cy="73" r="5" fill="${P}" ${st}/>
      ${face(75, 93, 1.15)}`, "Kiko the key"],
    bindy: [`<rect x="40" y="28" width="86" height="118" rx="8" fill="${W}" ${st}/>
      <path d="M126 44 v86" ${st}/>
      <rect x="26" y="20" width="88" height="124" rx="10" fill="${SU}" ${st}/>
      <rect x="26" y="20" width="18" height="124" rx="9" fill="${V}" ${st}/>
      <rect x="56" y="40" width="46" height="18" rx="4" fill="${W}" ${st}/>
      <path d="M64 49 h30" ${st}/>
      <path d="M114 100 q18 0 22 -18" fill="none" ${st}/><circle cx="137" cy="79" r="5" fill="${W}" ${st}/>
      <rect x="52" y="143" width="16" height="10" rx="4" fill="${V}" ${st}/>
      <rect x="88" y="143" width="16" height="10" rx="4" fill="${V}" ${st}/>
      ${face(79, 96, 1.3)}`, "Bindy the textbook"],
    umi: [`<path d="M75 4 v16" ${st}/>
      ${strap("M75 124 v20 q0 16 -16 16 q-12 0 -12 -12", M, 4)}
      <path d="M75 18 C104 44 104 98 89 126 H61 C46 98 46 44 75 18 Z" fill="${R}" ${st}/>
      <path d="M65 36 Q57 78 66 124 M85 36 Q93 78 84 124" fill="none" ${st}/>
      <rect x="54" y="90" width="42" height="13" rx="6" fill="${V}" ${st}/>
      <circle cx="88" cy="96.5" r="2.8" fill="${W}" ${st}/>
      ${face(75, 62, 1.15, W)}`, "Umi the umbrella"],
  };

  /* ---------------- LINE ICONS ---------------- */
  const ic = (d, label = "") =>
    `<svg class="ico" viewBox="0 0 24 24" aria-hidden="${label ? "false" : "true"}" ${label ? `role="img" aria-label="${label}"` : ""} fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const icons = {
    pin: ic(`<path d="M12 21s-6.5-6.4-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.6 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.3"/>`),
    cal: ic(`<rect x="4" y="5.5" width="16" height="15" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>`),
    search: ic(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>`),
    plus: ic(`<path d="M12 5v14M5 12h14"/>`),
    check: ic(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`),
    x: ic(`<path d="M6 6l12 12M18 6L6 18"/>`),
    tag: ic(`<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.5"/>`),
    soundOn: ic(`<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>`),
    soundOff: ic(`<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>`),
    arrow: ic(`<path d="M5 12h13M13 6l6 6-6 6"/>`),
  };

  /* ---------------- CURSORS (one pair per look) ---------------- */
  const cur = (svg, x, y, fallback) =>
    `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}, ${fallback}`;
  const pin = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M4 28 L13 19" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="19" cy="13" r="9" fill="${fill}" stroke="${INK}" stroke-width="2.5"/><circle cx="16" cy="10" r="2.4" fill="${W}"/></svg>`;
  const loupe = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M19 19 L28 28" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M19 19 L28 28" stroke="${SU}" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="12" r="9" fill="${fill}" stroke="${INK}" stroke-width="2.5"/><circle cx="9.5" cy="12" r="1.4" fill="${INK}"/><circle cx="14.5" cy="12" r="1.4" fill="${INK}"/></svg>`;
  const pencil = (fill) => `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M3 29 L6 21 L22 5 L27 10 L11 26 Z" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 21 L11 26" stroke="${INK}" stroke-width="2.5"/><path d="M3 29 L5 24 L8 27 Z" fill="${INK}"/><path d="M19 8 L24 13" stroke="${INK}" stroke-width="2.5"/></svg>`;
  const cursors = {
    a: { base: cur(pin(V), 4, 28, "auto"), hand: cur(pin(SU), 4, 28, "pointer") },
    b: { base: cur(loupe(W), 12, 12, "auto"), hand: cur(loupe(M), 12, 12, "pointer") },
    c: { base: cur(pencil(SU), 3, 29, "auto"), hand: cur(pencil(R), 3, 29, "pointer") },
  };

  window.ART = {
    item: (k) => { const [d, l] = items[k] || items.tag; return wrap("0 0 120 120", d, l); },
    mascot: (k, cls = "mascot") => { const [d, l] = mascots[k]; return wrap("0 0 150 170", d, l, cls); },
    icon: (k) => icons[k] || "",
    cursor: (t) => cursors[t] || cursors.a,
  };
})();
