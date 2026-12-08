// one person's profile: how they've changed, then each of their entries
const who = document.getElementById("who").textContent;
const evolution = document.getElementById("evolution");
const list = document.getElementById("entries");

// each reading: a number from an entry, how to sort it into a result,
// and how to say each result in the present ("usually") and past ("this time")
const TRAITS = [
  {
    get: (e) => e.language.subjectivity,
    pick: (v) => (v > 0.5 ? 0 : 1),
    say: [
      ["you write mostly about feelings and opinions", "you wrote mostly about feelings and opinions"],
      ["you write mostly about facts and events", "you wrote mostly about facts and events"],
    ],
  },
  {
    get: (e) => e.typing.wpm,
    pick: (v) => (v >= 40 ? 0 : v >= 20 ? 1 : 2),
    say: [
      ["the words come easily", "the words came easily"],
      ["you write at a steady pace", "you wrote at a steady pace"],
      ["the words come slowly", "the words came slowly"],
    ],
  },
  {
    get: (e) => e.deletions / Math.max(e.typing.keystrokes, 1),
    pick: (v) => (v > 0.1 ? 0 : 1),
    say: [
      ["you second-guess yourself a lot", "you second-guessed yourself a lot"],
      ["you mostly trust your first words", "you mostly trusted your first words"],
    ],
  },
  {
    get: (e) => e.breaks.length,
    pick: (v) => (v > 2 ? 0 : 1),
    say: [
      ["you stop to think often", "you stopped to think often"],
      ["you write without stopping much", "you wrote without stopping much"],
    ],
  },
];

// which result a trait gives, averaged over some entries
function result(trait, entries) {
  return trait.pick(entries.reduce((s, e) => s + trait.get(e), 0) / entries.length);
}

fetch("/entries?name=" + encodeURIComponent(who))
  .then((res) => res.json())
  .then((entries) => {
    const full = entries.filter((e) => e.typing.words > 0).sort((a, b) => a.time - b.time);
    showMeaning(full);
    showEvolution(full);
    // newest first
    for (const e of [...full].reverse()) {
      const section = document.createElement("section");
      section.className = "entry";
      const h = document.createElement("h2");
      h.textContent = new Date(e.time * 1000).toLocaleString();
      section.appendChild(h);
      if (e.text) {
        const q = document.createElement("blockquote");
        q.textContent = e.text;
        section.appendChild(q);
      }
      const body = document.createElement("div");
      renderReport(e, body);
      section.appendChild(body);
      list.appendChild(section);
    }
  });

// what their writing says about them. if their latest entry breaks the pattern
// of the earlier ones, say so: "usually you do x, but today you did y"
function showMeaning(full) {
  if (!full.length) return;
  const el = document.getElementById("meaning");
  const earlier = full.length > 1 ? full.slice(0, -1) : full;
  const latest = full[full.length - 1];
  const when = new Date(latest.time * 1000).toDateString() === new Date().toDateString() ? "today" : "last time";
  for (const t of TRAITS) {
    const p = document.createElement("p");
    const usual = result(t, earlier);
    const now = result(t, [latest]);
    if (usual === now) {
      p.textContent = t.say[result(t, full)][0] + ".";
    } else {
      const changed = document.createElement("strong");
      changed.className = "changed";
      changed.textContent = `${when} ${t.say[now][1]}`;
      p.append(`usually ${t.say[usual][0]}, but `, changed, ".");
    }
    el.appendChild(p);
  }
}

// how many entries, and their mood over time
function showEvolution(full) {
  const lines = [];
  if (!full.length) lines.push("no entries yet.");
  else {
    lines.push(`${full.length} entr${full.length > 1 ? "ies" : "y"} since ${new Date(full[0].time * 1000).toLocaleDateString()}.`);
    if (full.length > 1) {
      lines.push("mood over time: " + full.map((e) => e.language.overall).join(" → ") + ".");
    } else {
      lines.push("write again to see how you change.");
    }
  }
  for (const line of lines) {
    const p = document.createElement("p");
    p.textContent = line;
    evolution.appendChild(p);
  }
}
