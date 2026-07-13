const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

function toggleMenu() { document.querySelector('.nav-links').classList.toggle('open'); }

const SUBJECTS = [
  {key:'english', name:'📝 CDS English', icon:'📝'},
  {key:'maths', name:'📐 Mathematics', icon:'📐'},
  {key:'gk', name:'🌍 General Knowledge', icon:'🌍'},
  {key:'ssb', name:'🎖️ SSB Prep', icon:'🎖️'},
];

const STUDY_DATA = {
  english: {
    topics: [
      {
        id:'grammar', icon:'✍️', name:'Grammar Rules', sections: [
          {title:'Parts of Speech', content:`
            <div class="content-section">
              <h4>Noun</h4>
              <ul>
                <li>Proper Noun: names of specific persons, places — e.g., India, Arjun</li>
                <li>Common Noun: general names — e.g., soldier, river</li>
                <li>Abstract Noun: ideas, qualities — e.g., courage, freedom</li>
                <li>Collective Noun: group of things — e.g., army, fleet, crew</li>
              </ul>
            </div>
            <div class="content-section">
              <h4>Verb Tenses (Key Rules)</h4>
              <ul>
                <li>Simple Present: He <em>goes</em> to the academy.</li>
                <li>Present Perfect: She <em>has gone</em> to Delhi.</li>
                <li>Past Perfect: He <em>had left</em> before the exam.</li>
                <li>Future Perfect: They <em>will have completed</em> training.</li>
              </ul>
            </div>
          `},
          {title:'Subject-Verb Agreement', content:`
            <div class="content-section">
              <h4>Key Rules</h4>
              <ul>
                <li>"Each", "Every", "Either", "Neither" → singular verb</li>
                <li>"Either...or" / "Neither...nor" → verb agrees with nearest subject</li>
                <li>Collective nouns (army, team) → singular verb (generally)</li>
                <li>Uncountable nouns (furniture, news) → always singular</li>
                <li>"A number of" → plural; "The number of" → singular</li>
              </ul>
            </div>
          `},
          {title:'Articles & Prepositions', content:`
            <div class="content-section">
              <h4>Article Rules</h4>
              <ul>
                <li>Use "a" before consonant sounds: a university, a European country</li>
                <li>Use "an" before vowel sounds: an hour, an honest man</li>
                <li>No article before proper nouns, languages, sports</li>
                <li>Definite article "the" before superlatives, unique things</li>
              </ul>
              <h4>Common Prepositions</h4>
              <ul>
                <li>Good <em>at</em> (skill), Aim <em>at</em>, Agree <em>with</em> (person)</li>
                <li>Agree <em>to</em> (proposal), Afraid <em>of</em>, Interested <em>in</em></li>
                <li>Congratulate <em>on</em>, Compare <em>with</em> (similar) / <em>to</em> (different)</li>
                <li>Look forward <em>to</em>, Attend <em>to</em>, Stick <em>to</em></li>
              </ul>
            </div>
          `},
        ]
      },
      {
        id:'vocabulary', icon:'📖', name:'Vocabulary Lists', sections: [
          {title:'CDS High-Frequency Words', content:`
            <table class="vocab-table">
              <thead><tr><th>Word</th><th>Meaning</th><th>Antonym</th></tr></thead>
              <tbody>
                ${[['Benevolent','Kind, charitable','Malevolent'],['Ephemeral','Short-lived','Permanent'],
                   ['Loquacious','Talkative','Taciturn'],['Perspicacious','Shrewd, insightful','Obtuse'],
                   ['Ameliorate','To improve','Worsen'],['Ostentatious','Showy','Modest'],
                   ['Cogent','Convincing','Unconvincing'],['Prudent','Wise, careful','Reckless'],
                   ['Vacillate','To waver','Decide'],['Inexorable','Relentless','Flexible'],
                   ['Auspicious','Favourable','Inauspicious'],['Insolent','Rude, disrespectful','Respectful'],
                   ['Intrepid','Fearless','Timid'],['Laconic','Brief, concise','Verbose'],
                   ['Nefarious','Wicked','Virtuous'],['Obdurate','Stubborn','Flexible'],
                   ['Tenacious','Persistent','Irresolute'],['Voracious','Eager, greedy','Indifferent'],
                   ['Magnanimous','Very generous','Petty'],['Recalcitrant','Uncooperative','Cooperative']
                  ].map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
              </tbody>
            </table>
          `},
        ]
      },
      {
        id:'idioms', icon:'💬', name:'Common Idioms & Phrases', sections: [
          {title:'Top 30 CDS Idioms', content:`
            <table class="vocab-table">
              <thead><tr><th>Idiom</th><th>Meaning</th></tr></thead>
              <tbody>
                ${[['Bite the bullet','Endure a painful situation'],['Burn the midnight oil','Work late at night'],
                   ['Turn over a new leaf','Change behavior for the better'],['Hit the sack','Go to sleep'],
                   ['Add fuel to fire','Worsen a situation'],['A blessing in disguise','A good thing that seemed bad'],
                   ['Bite the dust','Fail or be defeated'],['Break a leg','Good luck'],
                   ['Break the ice','Start a conversation'],['Costs an arm and a leg','Very expensive'],
                   ['Cut corners','Do something poorly to save time'],['Hit the nail on the head','Exactly right'],
                   ['Let the cat out of the bag','Reveal a secret'],['Once in a blue moon','Rarely'],
                   ['Spill the beans','Disclose a secret'],['Take with a grain of salt','Be skeptical'],
                   ['Under the weather','Feeling ill'],['Beat around the bush','Avoid the main topic'],
                   ['Bite more than you can chew','Take on too much'],['Face the music','Accept consequences'],
                   ['Kill two birds with one stone','Accomplish two things at once'],['Miss the boat','Miss an opportunity'],
                   ['On the fence','Undecided'],['Pull someone\'s leg','Tease someone'],
                   ['Sit on the fence','Remain neutral'],['Steal the thunder','Take credit'],
                   ['Up in the air','Uncertain'],['Jump on the bandwagon','Follow a trend'],
                   ['Kick the bucket','Die'],['Bite the hand that feeds you','Act against a benefactor']
                  ].map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join('')}
              </tbody>
            </table>
          `},
        ]
      },
    ]
  },

  maths: {
    topics: [
      {
        id:'arithmetic', icon:'🔢', name:'Arithmetic', sections: [
          {title:'Percentage & Ratio Formulas', content:`
            <div class="formula-grid">
              <div class="formula-box"><div class="formula-name">Percentage</div><div class="formula-val">% = (Value / Total) × 100</div></div>
              <div class="formula-box"><div class="formula-name">% Change</div><div class="formula-val">= [(New - Old) / Old] × 100</div></div>
              <div class="formula-box"><div class="formula-name">Simple Interest</div><div class="formula-val">SI = P × R × T / 100</div></div>
              <div class="formula-box"><div class="formula-name">Compound Interest</div><div class="formula-val">CI = P[(1 + R/100)^T - 1]</div></div>
              <div class="formula-box"><div class="formula-name">Profit %</div><div class="formula-val">= (SP - CP) / CP × 100</div></div>
              <div class="formula-box"><div class="formula-name">Discount %</div><div class="formula-val">= (MP - SP) / MP × 100</div></div>
              <div class="formula-box"><div class="formula-name">Speed</div><div class="formula-val">Speed = Distance / Time</div></div>
              <div class="formula-box"><div class="formula-name">Average Speed</div><div class="formula-val">= 2ab / (a + b)</div></div>
              <div class="formula-box"><div class="formula-name">Work</div><div class="formula-val">Work = Rate × Time; Combined: 1/A + 1/B = 1/T</div></div>
              <div class="formula-box"><div class="formula-name">HCF/LCM</div><div class="formula-val">HCF × LCM = Product of two numbers</div></div>
            </div>
          `},
        ]
      },
      {
        id:'algebra', icon:'🔡', name:'Algebra', sections: [
          {title:'Key Algebraic Formulas', content:`
            <div class="formula-grid">
              <div class="formula-box"><div class="formula-name">(a+b)²</div><div class="formula-val">a² + 2ab + b²</div></div>
              <div class="formula-box"><div class="formula-name">(a-b)²</div><div class="formula-val">a² - 2ab + b²</div></div>
              <div class="formula-box"><div class="formula-name">(a+b)(a-b)</div><div class="formula-val">a² - b²</div></div>
              <div class="formula-box"><div class="formula-name">(a+b)³</div><div class="formula-val">a³ + 3a²b + 3ab² + b³</div></div>
              <div class="formula-box"><div class="formula-name">(a-b)³</div><div class="formula-val">a³ - 3a²b + 3ab² - b³</div></div>
              <div class="formula-box"><div class="formula-name">a³+b³</div><div class="formula-val">(a+b)(a²-ab+b²)</div></div>
              <div class="formula-box"><div class="formula-name">Quadratic Formula</div><div class="formula-val">x = [-b ± √(b²-4ac)] / 2a</div></div>
              <div class="formula-box"><div class="formula-name">Sum of roots</div><div class="formula-val">α + β = -b/a</div></div>
              <div class="formula-box"><div class="formula-name">Product of roots</div><div class="formula-val">α × β = c/a</div></div>
              <div class="formula-box"><div class="formula-name">AP nth term</div><div class="formula-val">a + (n-1)d</div></div>
              <div class="formula-box"><div class="formula-name">AP sum</div><div class="formula-val">n/2 × [2a + (n-1)d]</div></div>
              <div class="formula-box"><div class="formula-name">GP nth term</div><div class="formula-val">ar^(n-1)</div></div>
            </div>
          `},
        ]
      },
      {
        id:'geometry', icon:'📐', name:'Geometry', sections: [
          {title:'Angles & Lines', content:`
            <div class="content-section">
              <ul>
                <li>Sum of angles in a triangle = 180°</li>
                <li>Sum of angles in a quadrilateral = 360°</li>
                <li>Interior angle of regular polygon = (n-2) × 180° / n</li>
                <li>Exterior angle = 360° / n</li>
                <li>Alternate angles (parallel lines) = equal</li>
                <li>Co-interior angles = supplementary (180°)</li>
                <li>Angle in a semicircle = 90°</li>
                <li>Angle at centre = 2 × angle at circumference</li>
              </ul>
            </div>
          `},
        ]
      },
      {
        id:'trigonometry', icon:'📊', name:'Trigonometry', sections: [
          {title:'Trig Ratios & Identities', content:`
            <div class="formula-grid">
              <div class="formula-box"><div class="formula-name">sin²θ + cos²θ</div><div class="formula-val">= 1</div></div>
              <div class="formula-box"><div class="formula-name">1 + tan²θ</div><div class="formula-val">= sec²θ</div></div>
              <div class="formula-box"><div class="formula-name">1 + cot²θ</div><div class="formula-val">= cosec²θ</div></div>
              <div class="formula-box"><div class="formula-name">sin(A+B)</div><div class="formula-val">sinA cosB + cosA sinB</div></div>
              <div class="formula-box"><div class="formula-name">cos(A+B)</div><div class="formula-val">cosA cosB - sinA sinB</div></div>
              <div class="formula-box"><div class="formula-name">sin 2θ</div><div class="formula-val">2 sinθ cosθ</div></div>
              <div class="formula-box"><div class="formula-name">cos 2θ</div><div class="formula-val">cos²θ - sin²θ = 1 - 2sin²θ</div></div>
              <div class="formula-box"><div class="formula-name">Values: sin 0°, 30°, 45°, 60°, 90°</div><div class="formula-val">0, ½, 1/√2, √3/2, 1</div></div>
              <div class="formula-box"><div class="formula-name">Values: cos 0°, 30°, 45°, 60°, 90°</div><div class="formula-val">1, √3/2, 1/√2, ½, 0</div></div>
              <div class="formula-box"><div class="formula-name">Values: tan 0°, 30°, 45°, 60°, 90°</div><div class="formula-val">0, 1/√3, 1, √3, ∞</div></div>
            </div>
          `},
        ]
      },
      {
        id:'mensuration', icon:'📏', name:'Mensuration', sections: [
          {title:'Area & Volume Formulas', content:`
            <div class="formula-grid">
              <div class="formula-box"><div class="formula-name">Circle area</div><div class="formula-val">πr²</div></div>
              <div class="formula-box"><div class="formula-name">Circle circumference</div><div class="formula-val">2πr</div></div>
              <div class="formula-box"><div class="formula-name">Triangle area</div><div class="formula-val">½ × base × height</div></div>
              <div class="formula-box"><div class="formula-name">Equilateral triangle</div><div class="formula-val">√3a²/4; height = √3a/2</div></div>
              <div class="formula-box"><div class="formula-name">Rectangle</div><div class="formula-val">Area = l×b; Perimeter = 2(l+b)</div></div>
              <div class="formula-box"><div class="formula-name">Trapezium</div><div class="formula-val">½(a+b)×h</div></div>
              <div class="formula-box"><div class="formula-name">Cube</div><div class="formula-val">V = a³; SA = 6a²; Diagonal = a√3</div></div>
              <div class="formula-box"><div class="formula-name">Cuboid</div><div class="formula-val">V = lbh; SA = 2(lb+bh+lh)</div></div>
              <div class="formula-box"><div class="formula-name">Cylinder</div><div class="formula-val">V = πr²h; CSA = 2πrh; TSA = 2πr(h+r)</div></div>
              <div class="formula-box"><div class="formula-name">Cone</div><div class="formula-val">V = ⅓πr²h; CSA = πrl; l = √(r²+h²)</div></div>
              <div class="formula-box"><div class="formula-name">Sphere</div><div class="formula-val">V = 4/3πr³; SA = 4πr²</div></div>
              <div class="formula-box"><div class="formula-name">Heron's formula</div><div class="formula-val">√[s(s-a)(s-b)(s-c)]; s=(a+b+c)/2</div></div>
            </div>
          `},
        ]
      },
    ]
  },

  gk: {
    topics: [
      {
        id:'militaryhistory', icon:'🏛️', name:'Military History Dates', sections: [
          {title:'Key Dates in Indian Military History', content:`
            <table class="vocab-table">
              <thead><tr><th>Date</th><th>Event</th></tr></thead>
              <tbody>
                ${[['1 April 1895','Indian Army officially raised'],
                   ['26 January 1950','Republic of India — Army becomes Republic\'s army'],
                   ['15 January 1949','General K.M. Cariappa — first Indian Commander-in-Chief; Army Day'],
                   ['3 October 1947','First Kashmir War begins'],
                   ['26 July 1999','Kargil Vijay Diwas — victory declared'],
                   ['16 December 1971','Pakistan surrender — Liberation of Bangladesh'],
                   ['4 December 1971','Navy Day — Operation Trident on Karachi'],
                   ['8 October 1932','Indian Air Force raised; IAF Day'],
                   ['26 January 1950','Navy and Air Force also formally constituted under Republic'],
                   ['March 2019','Mission Shakti — ASAT test'],
                   ['2 September 2022','INS Vikrant commissioned'],
                   ['April 1984','Operation Meghdoot — Siachen secured'],
                   ['June 1984','Operation Blue Star — Golden Temple'],
                   ['April 1987','IPKF deployed in Sri Lanka (Operation Pawan)'],
                   ['18 May 1974','Smiling Buddha — India\'s first nuclear test'],
                   ['11 May 1998','Shakti — India declared nuclear weapons state'],
                   ['1999','Kargil War — India repels Pakistan intrusion'],
                   ['18 August 2022','INS Vikramaditya — last operational sortie before replacement'],
                   ['2023','INS Imphal commissioned (P15B)'],
                   ['2024','Operation Divyastra — Agni-V MIRV test']
                  ].map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join('')}
              </tbody>
            </table>
          `},
        ]
      },
      {
        id:'polity', icon:'⚖️', name:'Constitutional Cheat Sheet', sections: [
          {title:'Important Articles at a Glance', content:`
            <table class="vocab-table">
              <thead><tr><th>Article</th><th>Subject</th></tr></thead>
              <tbody>
                ${[['Art. 12-35','Fundamental Rights (Part III)'],
                   ['Art. 36-51','DPSP (Part IV)'],
                   ['Art. 51A','Fundamental Duties (11 duties)'],
                   ['Art. 52-78','The Union Executive'],
                   ['Art. 79-122','Parliament'],
                   ['Art. 123','President\'s Ordinance making power'],
                   ['Art. 124-147','Supreme Court'],
                   ['Art. 148','CAG of India'],
                   ['Art. 153-167','State Executive (Governor, CM)'],
                   ['Art. 214-232','High Courts'],
                   ['Art. 243','Panchayati Raj (73rd Amendment)'],
                   ['Art. 243Q','Municipalities (74th Amendment)'],
                   ['Art. 280','Finance Commission'],
                   ['Art. 315','UPSC and State PSCs'],
                   ['Art. 324','Election Commission'],
                   ['Art. 352','National Emergency'],
                   ['Art. 356','President\'s Rule in States'],
                   ['Art. 360','Financial Emergency'],
                   ['Art. 368','Constitutional Amendment'],
                   ['Art. 370','J&K special status (abrogated 2019)'],
                  ].map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join('')}
              </tbody>
            </table>
          `},
        ]
      },
      {
        id:'geography', icon:'🗺️', name:'Rivers, Mountains & Passes', sections: [
          {title:'Major Rivers of India', content:`
            <div class="content-section">
              <h4>Himalayan Rivers (perennial)</h4>
              <ul>
                <li><strong>Indus system:</strong> Indus, Jhelum, Chenab, Ravi, Beas, Sutlej</li>
                <li><strong>Ganga system:</strong> Ganga (longest Indian river 2525 km), Yamuna, Ghaghra, Son, Gandak, Kosi</li>
                <li><strong>Brahmaputra:</strong> Yarlung Tsangpo (Tibet) → Brahmaputra (India) → Jamuna (Bangladesh)</li>
              </ul>
              <h4>Peninsular Rivers (seasonal)</h4>
              <ul>
                <li><strong>East flowing:</strong> Mahanadi, Godavari (longest peninsular), Krishna, Cauvery</li>
                <li><strong>West flowing:</strong> Narmada, Tapi/Tapti (both flow in rift valleys)</li>
              </ul>
            </div>
          `},
          {title:'Mountain Ranges & Passes', content:`
            <table class="vocab-table">
              <thead><tr><th>Pass</th><th>Location / Connects</th></tr></thead>
              <tbody>
                ${[['Zoji La','J&K — Srinagar to Leh (NH1)'],
                   ['Rohtang Pass','HP — Manali to Lahaul-Spiti'],
                   ['Bara Lacha La','HP — Lahaul to Ladakh'],
                   ['Shipki La','HP — India-Tibet border on Sutlej'],
                   ['Nathu La','Sikkim — India-China border; trade route'],
                   ['Jelep La','Sikkim — connects to Tibet'],
                   ['Bomdi La','Arunachal — connects to Tawang'],
                   ['Khardung La','Ladakh — world\'s highest motorable pass (claims)'],
                   ['Chang La','Ladakh — Leh to Pangong region'],
                   ['Sela Pass','Arunachal — Tawang corridor'],
                  ].map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`).join('')}
              </tbody>
            </table>
          `},
        ]
      },
    ]
  },
  ssb: {
    topics: [
      {
        id:'olqs', icon:'⭐', name:'OLQ Descriptions', sections: [
          {title:'All 15 Officer Like Qualities', content:`
            <div class="olq-grid-sm">
              ${[['Effective Intelligence','Ability to grasp and adapt quickly; apply judgment in complex situations'],
                 ['Reasoning Ability','Logical thinking; ability to deduce conclusions from data'],
                 ['Organising Ability','Plan, coordinate, allocate resources effectively'],
                 ['Power of Expression','Communicate clearly and convincingly in speech and writing'],
                 ['Social Adaptability','Get along with people from different backgrounds'],
                 ['Cooperation','Work effectively in a team; share credit and burden'],
                 ['Sense of Responsibility','Accept and fulfil obligations diligently'],
                 ['Initiative','Take the first step without being told; be proactive'],
                 ['Self-Confidence','Belief in own capabilities; not shaken by failure'],
                 ['Speed of Decision','Make sound decisions quickly under pressure'],
                 ['Ability to Influence the Group','Inspire, motivate, and lead others naturally'],
                 ['Liveliness','Enthusiasm, energy, and spirited approach to life'],
                 ['Determination','Persistence in goals despite obstacles'],
                 ['Courage','Face danger and difficulty fearlessly; moral and physical'],
                 ['Stamina','Physical and mental endurance for sustained effort'],
                ].map(([name, desc]) => `<div class="olq-tile"><div class="olq-tile-name">${name}</div><div class="olq-tile-desc">${desc}</div></div>`).join('')}
            </div>
          `},
        ]
      },
      {
        id:'ssbstages', icon:'📋', name:'SSB Stage-wise Guide', sections: [
          {title:'Day 1-2: Screening Stage', content:`
            <div class="content-section">
              <h4>Officer Intelligence Rating (OIR)</h4>
              <ul>
                <li>Verbal and non-verbal intelligence tests</li>
                <li>Speed and accuracy both matter</li>
                <li>Practice series, analogies, figure classification</li>
              </ul>
              <h4>Picture Perception & Discussion Test (PPDT)</h4>
              <ul>
                <li>View a hazy image for 30 sec; write a story in 4 min</li>
                <li>Characters: age, sex, mood clearly stated</li>
                <li>Story: clear beginning, middle, end with positive outcome</li>
                <li>Group Discussion: narrate own story, reach consensus on common story</li>
              </ul>
            </div>
          `},
          {title:'Day 2-4: Psychological Tests', content:`
            <div class="content-section">
              <h4>TAT (Thematic Apperception Test)</h4>
              <ul>
                <li>12 pictures + 1 blank picture; 4 min per story</li>
                <li>Hero = you; stories should reflect OLQs</li>
                <li>Positive outcomes, proactive hero, realistic situations</li>
              </ul>
              <h4>WAT (Word Association Test)</h4>
              <ul>
                <li>60 words shown for 15 sec each; write first response</li>
                <li>Avoid negative, clichéd responses</li>
                <li>Show qualities: leadership, courage, service, teamwork</li>
              </ul>
              <h4>SRT (Situation Reaction Test)</h4>
              <ul>
                <li>60 situations in 30 min; quick, practical responses</li>
                <li>Show courage, initiative, leadership, calm</li>
              </ul>
              <h4>SDT (Self Description Test)</h4>
              <ul>
                <li>5 descriptions: how parents/teachers/friends/you see yourself + ideal self</li>
                <li>Be honest; consistency with interview is crucial</li>
              </ul>
            </div>
          `},
          {title:'Day 3-4: GTO Tasks', content:`
            <div class="content-section">
              <h4>GTO (Group Testing Officer) Tasks</h4>
              <ul>
                <li><strong>GD (Group Discussion):</strong> Two discussions; show leadership, listening</li>
                <li><strong>GPE (Group Planning Exercise):</strong> Solve a scenario collectively</li>
                <li><strong>PGT (Progressive Group Task):</strong> Team obstacle course</li>
                <li><strong>HGT (Half Group Task):</strong> Half the team; more individual visibility</li>
                <li><strong>Individual Obstacles:</strong> 10 obstacles; 3 min; quality over quantity</li>
                <li><strong>Command Task:</strong> Lead 2-3 subordinates; set by IO based on your performance</li>
                <li><strong>FGT (Final Group Task):</strong> Full group; last chance impression</li>
                <li><strong>Lecturette:</strong> 3-min impromptu speech on one of 4 random topics</li>
              </ul>
            </div>
          `},
          {title:'Day 4-5: Personal Interview & Conference', content:`
            <div class="content-section">
              <h4>Personal Interview (PI)</h4>
              <ul>
                <li>Know your PIQ (Personal Information Questionnaire) thoroughly</li>
                <li>Be clear on: why defence, family background, achievements, current affairs</li>
                <li>Show self-awareness: strengths, weaknesses, incidents that shaped you</li>
                <li>Dress formally; maintain eye contact; don't be defensive</li>
              </ul>
              <h4>Conference</h4>
              <ul>
                <li>All assessors present; brief interaction with full board</li>
                <li>Typically a brief question on something not covered</li>
                <li>Final decision: recommended / not recommended</li>
              </ul>
            </div>
          `},
        ]
      },
    ]
  }
};

// ===== RENDERING =====

let currentSubject = 'english';
let openTopics = {};

function renderSubjectNav() {
  document.getElementById('smSubjectNav').innerHTML = SUBJECTS.map(s =>
    `<button class="sm-subj-btn ${s.key === currentSubject ? 'active' : ''}" onclick="switchSubject('${s.key}')">
      ${s.name}
    </button>`
  ).join('');
}

function switchSubject(key) {
  currentSubject = key;
  renderSubjectNav();
  renderContent();
}

function renderContent() {
  const data = STUDY_DATA[currentSubject];
  if (!data) return;

  const topicsHtml = data.topics.map(topic => `
    <div class="sm-topic-card ${openTopics[topic.id] ? 'active' : ''}" onclick="toggleTopic('${topic.id}')">
      <div class="sm-topic-icon">${topic.icon}</div>
      <div class="sm-topic-name">${topic.name}</div>
      <div class="sm-topic-count">${topic.sections.length} section${topic.sections.length > 1 ? 's' : ''}</div>
    </div>
  `).join('');

  const contentHtml = data.topics.map(topic => `
    <div id="topic-${topic.id}" class="sm-topic-content ${openTopics[topic.id] ? 'open' : ''}">
      <h2 style="font-family:Rajdhani,sans-serif;font-size:1.4rem;color:var(--olive-dark);margin-bottom:1rem">
        ${topic.icon} ${topic.name}
      </h2>
      ${topic.sections.map((sec, si) => `
        <div class="accordion">
          <div class="accordion-header ${openTopics[topic.id + '-' + si] ? 'open' : ''}"
               onclick="toggleAccordion('${topic.id + '-' + si}')">
            ${sec.title}
            <span class="acc-arrow">▼</span>
          </div>
          <div class="accordion-body ${openTopics[topic.id + '-' + si] ? 'open' : ''}">
            ${sec.content}
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  document.getElementById('smContentArea').innerHTML = `
    <div class="sm-topic-grid">${topicsHtml}</div>
    ${contentHtml}
  `;
}

function toggleTopic(id) {
  openTopics[id] = !openTopics[id];
  // Close other topics
  const data = STUDY_DATA[currentSubject];
  data.topics.forEach(t => { if (t.id !== id) openTopics[t.id] = false; });
  renderContent();
  if (openTopics[id]) {
    setTimeout(() => {
      document.getElementById(`topic-${id}`)?.scrollIntoView({behavior:'smooth', block:'start'});
    }, 100);
  }
}

function toggleAccordion(key) {
  openTopics[key] = !openTopics[key];
  const header = event.currentTarget;
  const body = header.nextElementSibling;
  header.classList.toggle('open', openTopics[key]);
  body.classList.toggle('open', openTopics[key]);
}

// Initialize
renderSubjectNav();
renderContent();
