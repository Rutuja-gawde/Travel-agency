// Turns the itinerary text typed in /admin into days and Morning / Afternoon / Evening blocks.
//
//   Day 1 - Pandharpur Darshan           (day heading)
//   Photo: https://...                   (optional picture for that day)
//   Morning: Leave and drive to ...      (block; same label again adds another point)
//   Afternoon: ...
//   Evening: ...
//   Day 2: some plain step               (also accepted; goes into that day)
export function parseItinerary(text) {
  const days = [];
  let day = null, block = null;
  const newDay = (title) => { day = { title, key: "", photo: null, blocks: [] }; block = null; days.push(day); };
  for (const raw of String(text || "").split(/\r?\n/)) {
    const l = raw.trim();
    if (!l) continue;
    let m;
    if ((m = l.match(/^(day\s*\d+|last day)\s*(?:[-\u2013\u2014]\s*(.*))?$/i))) { newDay(m[2] ? `${m[1]} - ${m[2]}` : m[1]); day.key = m[1].toLowerCase().replace(/\s+/g, " "); continue; }
    if (!day) newDay("");
    if ((m = l.match(/^photo\s*:\s*(https?:\/\/\S+)$/i))) { day.photo = m[1]; continue; }
    if ((m = l.match(/^(day\s*\d+|last day)\s*:\s*(.+)$/i))) {
      const key = m[1].toLowerCase().replace(/\s+/g, " ");
      if (!day.title || (day.key && day.key !== key)) { if (day.title) newDay(m[1]); else day.title = m[1]; }
      day.key = key;
      if (block && block.label === "") block.items.push(m[2]); else { block = { label: "", items: [m[2]] }; day.blocks.push(block); }
      continue;
    }
    if ((m = l.match(/^(morning|afternoon|evening|night|optional|note)\s*(\([^)]*\))?\s*:\s*(.+)$/i))) {
      const label = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() + (m[2] ? " " + m[2] : "");
      if (block && block.label === label) block.items.push(m[3]);
      else { block = { label, items: [m[3]] }; day.blocks.push(block); }
      continue;
    }
    if (!block) { block = { label: "", items: [] }; day.blocks.push(block); }
    block.items.push(l);
  }
  return days;
}
