const ASSET_PATH = "../public/assets/";

const asset = (name) => `${ASSET_PATH}${name}`;

const waveAssets = {
  today: [
    "b742b552562baa0d.svg",
    "0a9afafe9f66a0e9.svg",
    "c7616a0ce943dd54.svg",
    "7a85de0b9a3d5d39.svg",
    "f682c8a778f25e3d.svg",
    "ffb97d5b08976c36.svg",
    "fa8c08aeb86f2045.svg",
    "2c599aad692f9143.svg",
  ],
  cycle: [
    "c6beb9271aea3628.svg",
    "d684050d8efbc2cb.svg",
    "46768012c4202679.svg",
    "7a85de0b9a3d5d39.svg",
    "03d2cddfa9785ea3.svg",
    "fc3ed967676dedb0.svg",
    "6973520fd569d70e.svg",
    "2c599aad692f9143.svg",
  ],
  workout: [
    "4b9eb112654a5cb7.svg",
    "5e2e7a54c13b046c.svg",
    "77a6f23914e091d7.svg",
    "7a85de0b9a3d5d39.svg",
    "209b78bd1ca65ff9.svg",
    "906c9516270cb6c6.svg",
    "2dfc52852b1d2822.svg",
    "2c599aad692f9143.svg",
  ],
  insights: [
    "fc3090d2f882c7fc.svg",
    "8a6b47713b3003a8.svg",
    "a521fe0b0ea19664.svg",
    "7a85de0b9a3d5d39.svg",
    "8f84ff0a2555f6f5.svg",
    "d60e04c076744caf.svg",
    "221dd0a8d7f7983f.svg",
    "2c599aad692f9143.svg",
  ],
  wellbeing: [
    "f2184e3ff39188b5.svg",
    "5a6887fac4ef3618.svg",
    "f8d5757f05a143c9.svg",
    "7a85de0b9a3d5d39.svg",
    "19a6a98215cf8aa9.svg",
    "a223f0e98bd64c95.svg",
    "ed98c6cd671c4869.svg",
    "2c599aad692f9143.svg",
  ],
};

const navItems = [
  {
    id: "today",
    label: "Heute",
    activeIcon: "2dacc72898ec9c03.svg",
    icon: "c9a618b37b1956fa.svg",
  },
  {
    id: "cycle",
    label: "Zyklus",
    activeIcon: "5d065037a0b277c2.svg",
    icon: "598d338f011daaa9.svg",
  },
  {
    id: "workout",
    label: "Training",
    activeIcon: "9659f4354b59fa17.svg",
    icon: "6fc6213bb5304506.svg",
  },
  {
    id: "insights",
    label: "Spoecials",
    activeIcon: "e65dd73871e6282f.svg",
    icon: "eabcef29e332ac84.svg",
  },
];

const exercises = [
  ["01", "Kniebeugen", "4 × 8 Wdh.", 4, "#ff4b9b"],
  ["02", "Hip Thrusts", "3 × 10 Wdh.", 3, "#ff71cb"],
  ["03", "Klimmzüge", "3 × 6 Wdh.", 3, "#f5a9d8"],
  ["04", "Burpee-Intervalle", "5 × 40 Sek.", 5, "#d58bb4"],
];

const wellbeingTips = [
  ["I", "Menstruation", "Eisen", "Linsen, Spinat, dazu Vitamin C", "#fad5db"],
  ["II", "Follikelphase", "Protein", "Eier, Tofu, Joghurt für den Aufbau", "#f5a9d8"],
  ["III", "Eisprung", "Energie", "Komplexe Kohlenhydrate vor dem Training", "#ff71cb"],
  ["IV", "Lutealphase", "Magnesium", "Nüsse, Haferflocken, dunkle Schokolade", "#d58bb4"],
];

const phaseColors = ["#ff006ae0", "#f4c7e3", "#fad5db", "#ff79c3", "#ff79c3"];
const moods = ["Müde", "Okay", "Stark"];

const state = {
  screen: "today",
  mood: "Okay",
  symptoms: [],
  sets: [1, 1, 1, 1],
};

const app = document.querySelector("#app");

function header(title, subtitle) {
  return `
    <header class="page-header">
      <h1>${title}</h1>
      <p>${subtitle}</p>
    </header>
  `;
}

function waves() {
  const currentWaves = waveAssets[state.screen];
  const createWave = (src, index) =>
    `<img class="wave wave-${index}" src="${asset(src)}" alt="" />`;

  return `
    <div class="waves" aria-hidden="true">
      <div class="wave-set wave-top">
        ${currentWaves.slice(0, 4).map(createWave).join("")}
      </div>
      <div class="wave-set wave-bottom">
        ${currentWaves.slice(4).map(createWave).join("")}
      </div>
    </div>
  `;
}

function bottomNav() {
  const activeScreen = state.screen === "wellbeing" ? "cycle" : state.screen;

  return `
    <nav class="bottom-nav" aria-label="Hauptnavigation">
      ${navItems
        .map((item) => {
          const selected = activeScreen === item.id;
          return `
            <button
              class="nav-item ${selected ? "is-active" : ""}"
              data-screen="${item.id}"
              ${selected ? 'aria-current="page"' : ""}
            >
              <span class="nav-icon">
                <img
                  src="${asset(selected ? item.activeIcon : item.icon)}"
                  alt=""
                  width="16"
                  height="16"
                />
              </span>
              <span>${item.label}</span>
            </button>
          `;
        })
        .join("")}
    </nav>
  `;
}

function todayScreen() {
  return `
    ${header("Heute", "Tag 14 · Eisprung")}
    <main class="content today-content">
      <section class="energy-hero" aria-label="Energie im Eisprung">
        <div class="hero-art">
          <img class="hero-circle" src="${asset("3a9f63b69f574c4d.svg")}" alt="" />
          <img
            class="hero-person"
            src="${asset("c7ddb19f52c0b3d1.svg")}"
            alt="Person in einer Bizepspose"
          />
        </div>
        <span class="pill strong">Energie: Peak</span>
      </section>

      <section class="card training-card">
        <p class="eyebrow">Dein Training heute</p>
        <h2>Intervalle &amp; Bestleistungen</h2>
        <p>HIIT · 25 Min · hohe Intensität</p>
        <button class="primary-button compact" data-screen="workout">Training starten</button>
      </section>

      <section class="card mood-card">
        <h2>Wie fühlst du dich heute?</h2>
        <label class="mood-range">
          <span class="sr-only">Stimmung auswählen</span>
          <img src="${asset("ae50210d71e934ee.svg")}" alt="" />
          <input
            type="range"
            min="0"
            max="2"
            value="${moods.indexOf(state.mood)}"
            data-mood-range
          />
        </label>
        <div class="mood-options">
          ${moods
            .map(
              (mood) => `
                <button
                  class="${state.mood === mood ? "selected" : ""}"
                  data-mood="${mood}"
                >
                  ${mood}
                </button>
              `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function cycleScreen() {
  const weekdays = ["M", "D", "M", "D", "F", "S", "S"];
  const symptoms = ["Krämpfe", "Müde", "Gut", "Hunger", "Schlaf"];
  const legend = [
    ["2cfdd4dc073c5e7c.svg", "Menstruation"],
    ["524d23fa87c021d4.svg", "Follikel"],
    ["d8c164285d71a631.svg", "Eisprung"],
    ["6b5dd33d320bbc15.svg", "Luteal"],
  ];

  return `
    ${header("November", "Zyklustag 14 von 28")}
    <main class="content cycle-content">
      <section class="card energy-chart">
        <h3>Energie-Verlauf</h3>
        <img
          src="${asset("1deb68bc30f8fa18.svg")}"
          alt="Beispielhafter Energieverlauf"
        />
      </section>

      <section class="card calendar" aria-label="Kalender November">
        <div class="weekdays">
          ${weekdays.map((day) => `<span>${day}</span>`).join("")}
        </div>
        <div class="days">
          ${Array.from({ length: 30 }, (_, index) => index + 1)
            .map((day) => {
              const colorIndex =
                day <= 5 ? 0 : day <= 13 ? 1 : day <= 16 ? 2 : day <= 21 ? 3 : 4;
              return `
                <button
                  class="${day === 14 ? "current" : ""}"
                  style="background-color: ${phaseColors[colorIndex]}"
                  aria-label="Zyklustag ${day}"
                >
                  ${day}
                </button>
              `;
            })
            .join("")}
        </div>
      </section>

      <section class="card legend">
        ${legend
          .map(
            ([icon, label]) => `
              <span>
                <img src="${asset(icon)}" alt="" width="11" height="11" />
                ${label}
              </span>
            `,
          )
          .join("")}
      </section>

      <section class="card symptoms">
        <button class="section-link" data-screen="wellbeing">Symptome loggen</button>
        <div>
          ${symptoms
            .map(
              (symptom) => `
                <button
                  class="${state.symptoms.includes(symptom) ? "selected" : ""}"
                  data-symptom="${symptom}"
                >
                  ${symptom}
                </button>
              `,
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function workoutScreen() {
  return `
    ${header("Workout", "Eisprung · Peak-Training")}
    <main class="content workout-content">
      <section class="exercise-list" aria-label="Übungsliste">
        ${exercises
          .map(
            ([number, name, detail, max, color], index) => `
              <button class="exercise card" data-exercise="${index}">
                <span class="exercise-number" style="background-color: ${color}">
                  ${number}
                </span>
                <span class="exercise-copy">
                  <strong>${name}</strong>
                  <small>${detail}</small>
                </span>
                <span class="set-count">${state.sets[index]}/${max}</span>
              </button>
            `,
          )
          .join("")}
      </section>
      <p class="duration">ca. 45 Min · 4 Übungen</p>
      <button class="primary-button">Los geht's</button>
      <button class="secondary-button">Heute fühle ich mich anders</button>
    </main>
  `;
}

function specialsScreen() {
  return `
    ${header("Spoecials", "Dein täglicher Zyklus-Boost")}
    <main class="content specials-content">
      <section class="cycle-info" aria-labelledby="cycle-info-title">
        <span class="cycle-info-day">Tag 14</span>
        <div>
          <p class="specials-eyebrow">Heute in deinem Zyklus</p>
          <h2 id="cycle-info-title">Eisprung · volle Energie</h2>
          <p>
            Dein Östrogenspiegel ist hoch. Ein guter Moment für intensive Bewegung, neue
            Bestleistungen und alles, was dir Selbstvertrauen gibt.
          </p>
        </div>
      </section>

      <section class="card daily-meme" aria-labelledby="meme-title">
        <div class="meme-heading">
          <h2 id="meme-title">Meme for the day</h2>
        </div>
        <div
          class="meme-placeholder"
          role="img"
          aria-label="Platzhalter für das Meme des Tages"
        >
          <span class="meme-placeholder-icon" aria-hidden="true"></span>
        </div>
      </section>

      <section class="achievements" aria-labelledby="achievements-title">
        <div class="achievements-heading">
          <div>
            <p class="specials-eyebrow">Deine Erfolge</p>
            <h2 id="achievements-title">Du bist im Flow</h2>
          </div>
          <span>3 von 4</span>
        </div>
        <ul>
          <li>
            <span aria-hidden="true">01</span>
            <div>
              <strong>7 Tage eingecheckt</strong>
              <small>Du bleibst mit deinem Körper im Gespräch.</small>
            </div>
          </li>
          <li>
            <span aria-hidden="true">02</span>
            <div>
              <strong>3 Workouts geschafft</strong>
              <small>Dein Wochenziel ist fast erreicht.</small>
            </div>
          </li>
          <li>
            <span aria-hidden="true">03</span>
            <div>
              <strong>Stimmung getrackt</strong>
              <small>Schon 12 Einträge in diesem Zyklus.</small>
            </div>
          </li>
        </ul>
      </section>
    </main>
  `;
}

function wellbeingScreen() {
  return `
    ${header("Wohlbefinden", "Tipps für deine Phase")}
    <main class="content wellbeing-content">
      <section class="tips">
        ${wellbeingTips
          .map(
            ([roman, phase, nutrient, text, color]) => `
              <article class="card tip">
                <span class="phase-marker" style="background-color: ${color}">
                  ${roman}
                </span>
                <div>
                  <span class="tip-phase">${phase}</span>
                  <h2>${nutrient}</h2>
                  <p>${text}</p>
                </div>
              </article>
            `,
          )
          .join("")}
      </section>
      <button class="card breathing">
        <strong>Atemübung · 3 Min</strong>
        <span>Kurz runterkommen vor dem Schlafen</span>
      </button>
    </main>
  `;
}

const screens = {
  today: todayScreen,
  cycle: cycleScreen,
  workout: workoutScreen,
  insights: specialsScreen,
  wellbeing: wellbeingScreen,
};

function render() {
  app.innerHTML = `
    <div class="app-screen screen-${state.screen}">
      ${waves()}
      <div class="screen-inner">
        ${screens[state.screen]()}
        ${bottomNav()}
      </div>
    </div>
  `;
}

app.addEventListener("click", (event) => {
  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    state.screen = screenButton.dataset.screen;
    render();
    return;
  }

  const moodButton = event.target.closest("[data-mood]");
  if (moodButton) {
    state.mood = moodButton.dataset.mood;
    render();
    return;
  }

  const symptomButton = event.target.closest("[data-symptom]");
  if (symptomButton) {
    const symptom = symptomButton.dataset.symptom;
    state.symptoms = state.symptoms.includes(symptom)
      ? state.symptoms.filter((item) => item !== symptom)
      : [...state.symptoms, symptom];
    render();
    return;
  }

  const exerciseButton = event.target.closest("[data-exercise]");
  if (exerciseButton) {
    const index = Number(exerciseButton.dataset.exercise);
    const max = exercises[index][3];
    state.sets[index] = state.sets[index] >= max ? 1 : state.sets[index] + 1;
    render();
  }
});

app.addEventListener("input", (event) => {
  if (event.target.matches("[data-mood-range]")) {
    state.mood = moods[Number(event.target.value)];
    render();
  }
});

render();
