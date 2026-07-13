let currentNote = 'eng-grammar';
// More notes added below after NOTES object


const NOTES = {
'eng-grammar': {title:'📝 English Grammar Rules', content:`
<button class="print-btn" onclick="window.print()">🖨️ Print</button>
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">English Grammar Rules for CDS/NDA/AFCAT</h2>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Subject-Verb Agreement <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">Singular subject → Singular verb | Plural subject → Plural verb</div>
<ul style="margin:.8rem 0;padding-left:1.2rem">
<li><strong>Collective nouns</strong> (team, army, committee) → singular verb: "The team <em>is</em> ready"</li>
<li><strong>Either/Neither</strong> → singular verb: "Neither of the soldiers <em>was</em> late"</li>
<li><strong>As well as / Along with / Together with</strong> → verb agrees with first subject: "The Colonel as well as his officers <em>was</em> present"</li>
<li><strong>Each / Every / Either / Neither</strong> → always singular</li>
<li><strong>None</strong> → can be singular or plural depending on context</li>
<li><strong>The number of</strong> → singular | <strong>A number of</strong> → plural</li>
</ul>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Tenses Quick Reference <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<table class="notes-table"><tr><th>Tense</th><th>Structure</th><th>Keyword</th></tr>
<tr><td>Simple Present</td><td>V1 / V1+s</td><td>always, usually, every day</td></tr>
<tr><td>Present Continuous</td><td>is/am/are + V1+ing</td><td>now, at present</td></tr>
<tr><td>Present Perfect</td><td>has/have + V3</td><td>just, already, yet, ever, never</td></tr>
<tr><td>Simple Past</td><td>V2</td><td>yesterday, ago, last</td></tr>
<tr><td>Past Perfect</td><td>had + V3</td><td>before, by the time, after</td></tr>
<tr><td>Simple Future</td><td>will/shall + V1</td><td>tomorrow, next week</td></tr>
</table>
<div class="formula-box">⚠️ 'Since' = point of time (since 2020) | 'For' = period (for 3 years)</div>
<div class="formula-box">⚠️ Present perfect CANNOT be used with past time words (yesterday, ago, last)</div>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Prepositions — Common Rules <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<table class="notes-table"><tr><th>Verb/Adj</th><th>Preposition</th><th>Example</th></tr>
<tr><td>Good/bad</td><td>at</td><td>good at maths</td></tr>
<tr><td>Afraid/proud</td><td>of</td><td>afraid of failure</td></tr>
<tr><td>Interested</td><td>in</td><td>interested in joining army</td></tr>
<tr><td>Married</td><td>to</td><td>married to an officer</td></tr>
<tr><td>Insist</td><td>on (+gerund)</td><td>insisted on going</td></tr>
<tr><td>Look forward</td><td>to (+gerund)</td><td>looking forward to meeting</td></tr>
<tr><td>Agree</td><td>with (person) / to (plan)</td><td>agreed with him</td></tr>
<tr><td>Key</td><td>to</td><td>key to success</td></tr>
</table>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Reported Speech Rules <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">Reporting verb in PAST → backshift all tenses in reported speech</div>
<table class="notes-table"><tr><th>Direct</th><th>Indirect</th></tr>
<tr><td>is/am/are</td><td>was/were</td></tr>
<tr><td>will</td><td>would</td></tr>
<tr><td>can</td><td>could</td></tr>
<tr><td>may</td><td>might</td></tr>
<tr><td>has/have</td><td>had</td></tr>
<tr><td>today</td><td>that day</td></tr>
<tr><td>tomorrow</td><td>the next day</td></tr>
<tr><td>yesterday</td><td>the previous day</td></tr>
</table>
</div></div>`},
'eng-vocab': {title:'📖 Important Vocabulary', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">High-Frequency CDS/NDA Vocabulary</h2>
<table class="notes-table"><tr><th>Word</th><th>Meaning</th><th>Antonym</th><th>Synonym</th></tr>
<tr><td>Valiant</td><td>Brave in battle</td><td>Cowardly</td><td>Gallant, Courageous</td></tr>
<tr><td>Belligerent</td><td>Hostile, aggressive</td><td>Peaceful</td><td>Pugnacious, Warlike</td></tr>
<tr><td>Frugal</td><td>Economical</td><td>Extravagant</td><td>Thrifty, Sparing</td></tr>
<tr><td>Magnanimous</td><td>Very generous</td><td>Petty</td><td>Munificent, Generous</td></tr>
<tr><td>Tenacious</td><td>Persistent</td><td>Yielding</td><td>Persistent, Dogged</td></tr>
<tr><td>Verbose</td><td>Using too many words</td><td>Concise</td><td>Wordy, Talkative</td></tr>
<tr><td>Prudent</td><td>Careful, wise</td><td>Reckless</td><td>Judicious, Sensible</td></tr>
<tr><td>Indomitable</td><td>Unconquerable</td><td>Submissive</td><td>Invincible, Dauntless</td></tr>
<tr><td>Fortitude</td><td>Courage in adversity</td><td>Cowardice</td><td>Bravery, Resilience</td></tr>
<tr><td>Taciturn</td><td>Reserved, silent</td><td>Loquacious</td><td>Reticent, Quiet</td></tr>
<tr><td>Ephemeral</td><td>Short-lived</td><td>Permanent</td><td>Transient, Fleeting</td></tr>
<tr><td>Ebullient</td><td>Enthusiastic</td><td>Depressed</td><td>Exuberant, Vivacious</td></tr>
<tr><td>Sagacious</td><td>Wise</td><td>Foolish</td><td>Astute, Judicious</td></tr>
<tr><td>Perfidious</td><td>Treacherous</td><td>Loyal</td><td>Treacherous, Deceitful</td></tr>
<tr><td>Dauntless</td><td>Fearless</td><td>Timid</td><td>Intrepid, Bold</td></tr>
<tr><td>Loquacious</td><td>Very talkative</td><td>Taciturn</td><td>Garrulous, Verbose</td></tr>
<tr><td>Impetuous</td><td>Rash, hasty</td><td>Deliberate</td><td>Rash, Impulsive</td></tr>
<tr><td>Ubiquitous</td><td>Present everywhere</td><td>Rare</td><td>Omnipresent, Pervasive</td></tr>
<tr><td>Laconic</td><td>Brief in speech</td><td>Verbose</td><td>Terse, Concise</td></tr>
<tr><td>Nefarious</td><td>Wicked</td><td>Virtuous</td><td>Villainous, Heinous</td></tr>
</table>`}};
// Additional notes
const NOTES_EXTRA = {
'maths-arith': {title:'📐 Arithmetic Formulas', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">Arithmetic — Key Formulas</h2>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Percentage <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">% = (Part/Whole) × 100</div>
<div class="formula-box">If price rises by x%, consumption must reduce by x/(100+x) × 100 to keep expenditure same</div>
<div class="formula-box">If A is x% more than B → B is x/(100+x) × 100 % less than A</div>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Profit & Loss <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">Profit% = (Profit/CP) × 100 | Loss% = (Loss/CP) × 100</div>
<div class="formula-box">SP = CP × (100+Profit%)/100 | CP = SP × 100/(100+Profit%)</div>
<div class="formula-box">Discount% = (Discount/MP) × 100</div>
<div class="formula-box">Equal % gain & loss on same SP → always LOSS. Loss% = (x/10)² where x = common %</div>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Simple & Compound Interest <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">SI = PRT/100 | A = P + SI</div>
<div class="formula-box">CI: A = P(1 + R/100)^n | CI = A - P</div>
<div class="formula-box">CI - SI for 2 years = P(R/100)²</div>
<div class="formula-box">Double at SI in n years: R = 100/n</div>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Speed, Time & Distance <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">Speed = Distance/Time | 1 km/h = 5/18 m/s | 1 m/s = 18/5 km/h</div>
<div class="formula-box">Relative speed (same dir) = S1 - S2 | (opp dir) = S1 + S2</div>
<div class="formula-box">Average speed = 2S1×S2/(S1+S2) for equal distances</div>
<div class="formula-box">Train crossing pole: time = train length / speed</div>
<div class="formula-box">Train crossing platform: time = (train + platform length) / speed</div>
</div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">Time & Work <span class="acc-arrow">▼</span></div>
<div class="acc-body">
<div class="formula-box">If A does work in n days → rate = 1/n per day</div>
<div class="formula-box">A + B together: rate = 1/a + 1/b, time = ab/(a+b)</div>
<div class="formula-box">Pipe: Fill rate - Empty rate = Net rate</div>
</div></div>`},
'maths-trig': {title:'📐 Trigonometry', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">Trigonometry — Complete Reference</h2>
<table class="notes-table"><tr><th>Angle</th><th>sin</th><th>cos</th><th>tan</th></tr>
<tr><td>0°</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>30°</td><td>1/2</td><td>√3/2</td><td>1/√3</td></tr>
<tr><td>45°</td><td>1/√2</td><td>1/√2</td><td>1</td></tr>
<tr><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>
<tr><td>90°</td><td>1</td><td>0</td><td>∞</td></tr>
</table>
<div class="formula-box">sin²θ + cos²θ = 1</div>
<div class="formula-box">1 + tan²θ = sec²θ</div>
<div class="formula-box">1 + cot²θ = cosec²θ</div>
<div class="formula-box">sin(90°-θ) = cosθ | cos(90°-θ) = sinθ | tan(90°-θ) = cotθ</div>
<div class="formula-box">sin(A+B) = sinA cosB + cosA sinB</div>
<div class="formula-box">cos(A+B) = cosA cosB - sinA sinB</div>`},
'gk-polity': {title:'⚖️ Constitution Articles', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">Important Articles of Indian Constitution</h2>
<table class="notes-table"><tr><th>Article</th><th>Subject</th></tr>
<tr><td>12-35</td><td>Fundamental Rights (Part III)</td></tr>
<tr><td>14</td><td>Right to Equality</td></tr>
<tr><td>17</td><td>Abolition of Untouchability</td></tr>
<tr><td>19</td><td>Freedom of Speech, Assembly, Movement</td></tr>
<tr><td>21</td><td>Right to Life and Personal Liberty</td></tr>
<tr><td>21A</td><td>Right to Education (86th Amendment 2002)</td></tr>
<tr><td>32</td><td>Right to Constitutional Remedies (Heart & Soul)</td></tr>
<tr><td>36-51</td><td>Directive Principles (Part IV)</td></tr>
<tr><td>51A</td><td>Fundamental Duties (42nd Amendment 1976)</td></tr>
<tr><td>52</td><td>The President of India</td></tr>
<tr><td>54</td><td>Election of President</td></tr>
<tr><td>76</td><td>Attorney General of India</td></tr>
<tr><td>112</td><td>Annual Financial Statement (Budget)</td></tr>
<tr><td>338</td><td>National Commission for SCs</td></tr>
<tr><td>352</td><td>National Emergency (War/External Aggression)</td></tr>
<tr><td>356</td><td>President Rule in State</td></tr>
<tr><td>360</td><td>Financial Emergency</td></tr>
<tr><td>370</td><td>Special status to J&K (Abrogated 2019)</td></tr>
</table>`},
'gk-defence': {title:'🎖️ Indian Defence Forces', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">Indian Armed Forces — Quick Reference</h2>
<table class="notes-table"><tr><th>Force</th><th>HQ</th><th>Motto</th><th>Chief</th></tr>
<tr><td>Indian Army</td><td>New Delhi</td><td>Service Before Self (सेवा परमो धर्मः)</td><td>Chief of Army Staff (COAS)</td></tr>
<tr><td>Indian Navy</td><td>New Delhi</td><td>Sam No Varunah</td><td>Chief of Naval Staff (CNS)</td></tr>
<tr><td>Indian Air Force</td><td>New Delhi</td><td>Nabhah Sprisham Diptam</td><td>Chief of Air Staff (CAS)</td></tr>
</table>
<table class="notes-table" style="margin-top:1rem"><tr><th>Award</th><th>Type</th><th>Rank</th></tr>
<tr><td>Param Vir Chakra</td><td>Wartime gallantry</td><td>Highest military</td></tr>
<tr><td>Maha Vir Chakra</td><td>Wartime gallantry</td><td>2nd highest</td></tr>
<tr><td>Vir Chakra</td><td>Wartime gallantry</td><td>3rd</td></tr>
<tr><td>Ashoka Chakra</td><td>Peacetime gallantry</td><td>Highest peacetime</td></tr>
<tr><td>Kirti Chakra</td><td>Peacetime gallantry</td><td>2nd</td></tr>
<tr><td>Shaurya Chakra</td><td>Peacetime gallantry</td><td>3rd</td></tr>
</table>`},
'ssb-olq': {title:'⭐ 15 Officer Like Qualities', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1.5rem">15 OLQs — Officer Like Qualities</h2>
<table class="notes-table"><tr><th>#</th><th>OLQ</th><th>Description</th><th>How to Show</th></tr>
<tr><td>1</td><td>Effective Intelligence</td><td>Practical use of knowledge</td><td>Solve problems with available resources</td></tr>
<tr><td>2</td><td>Reasoning Ability</td><td>Logical thinking</td><td>Explain your decisions clearly</td></tr>
<tr><td>3</td><td>Organising Ability</td><td>Plan and coordinate</td><td>Structure tasks methodically in GTO</td></tr>
<tr><td>4</td><td>Power of Expression</td><td>Clear communication</td><td>Speak confidently in GD and Lecturette</td></tr>
<tr><td>5</td><td>Social Adaptability</td><td>Work in any group</td><td>Adjust to diverse teammates</td></tr>
<tr><td>6</td><td>Cooperation</td><td>Teamwork</td><td>Help others achieve group goal in GTO</td></tr>
<tr><td>7</td><td>Sense of Responsibility</td><td>Own your tasks</td><td>Volunteer for difficult tasks</td></tr>
<tr><td>8</td><td>Initiative</td><td>Act without being told</td><td>Suggest solutions, lead when no one does</td></tr>
<tr><td>9</td><td>Self Confidence</td><td>Trust your judgment</td><td>Speak without hesitation, maintain posture</td></tr>
<tr><td>10</td><td>Speed of Decision</td><td>Quick sound judgment</td><td>Act fast in Command Task and SRT</td></tr>
<tr><td>11</td><td>Ability to Influence Group</td><td>Leadership</td><td>Motivate team, not dominate</td></tr>
<tr><td>12</td><td>Liveliness</td><td>Energy & enthusiasm</td><td>Stay energetic throughout 5 days</td></tr>
<tr><td>13</td><td>Determination</td><td>Persist despite obstacles</td><td>Don't give up mid-obstacle in GTO</td></tr>
<tr><td>14</td><td>Courage</td><td>Face danger bravely</td><td>Attempt all Individual Obstacles</td></tr>
<tr><td>15</td><td>Stamina</td><td>Physical & mental endurance</td><td>Maintain performance on Day 4-5</td></tr>
</table>`},
};
Object.assign(NOTES, NOTES_EXTRA);

// Functions
function showNote(id, el) {
  currentNote = id;
  if (el) { document.querySelectorAll('.ns-item').forEach(i => i.classList.remove('active')); el.classList.add('active'); }
  const note = NOTES[id];
  if (!note) { document.getElementById('noteContent').innerHTML = '<p style="color:#555">Note not found.</p>'; return; }
  document.getElementById('noteContent').innerHTML = note.content;
}

function toggleAcc(head) {
  const body = head.nextElementSibling;
  const arrow = head.querySelector('.acc-arrow');
  const open = body.classList.contains('open');
  body.classList.toggle('open', !open);
  body.style.display = open ? 'none' : 'block';
  if (arrow) arrow.textContent = open ? '▼' : '▲';
}

function searchNotes() {
  const q = document.getElementById('notesSearch').value.toLowerCase();
  if (!q) { showNote(currentNote, null); return; }
  let results = '';
  Object.entries(NOTES).forEach(([id, note]) => {
    const text = note.content.replace(/<[^>]+>/g, ' ');
    if (text.toLowerCase().includes(q)) {
      const idx = text.toLowerCase().indexOf(q);
      const snippet = text.slice(Math.max(0,idx-50), idx+150);
      results += `<div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:1rem;margin-bottom:1rem;border:1px solid rgba(255,255,255,0.08)">
        <div style="color:var(--gold-light);font-weight:600;margin-bottom:.5rem">${note.title}</div>
        <div style="color:#888;font-size:.85rem">...${snippet}...</div>
        <button class="btn btn-outline" onclick="showNote('${id}',null)" style="margin-top:.8rem;font-size:.82rem">View Full Note →</button>
      </div>`;
    }
  });
  document.getElementById('noteContent').innerHTML = results || '<p style="color:#555">No results found.</p>';
}

document.addEventListener('DOMContentLoaded', () => showNote('eng-grammar', document.querySelector('.ns-item')));

// ── ADDITIONAL NOTES ──────────────────────────────────────
NOTES['maths-arith'] = {title:'📐 Arithmetic Formulas', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Arithmetic — Key Formulas</h2>
<div class="formula-box">% = (Part/Whole) × 100</div>
<div class="formula-box">Profit% = (Profit/CP) × 100 | SP = CP(100+P%)/100</div>
<div class="formula-box">SI = PRT/100 | CI: A = P(1+R/100)^n</div>
<div class="formula-box">Speed = Distance/Time | 1 km/h = 5/18 m/s</div>
<div class="formula-box">Average speed = 2S1×S2/(S1+S2) for equal distances</div>
<div class="formula-box">Train crossing pole = Train length / Speed</div>
<div class="formula-box">Time & Work: A+B together = ab/(a+b) days</div>
<div class="formula-box">Boat upstream: S - R | Downstream: S + R | S = (D+U)/2 | R = (D-U)/2</div>`};

NOTES['maths-algebra'] = {title:'📐 Algebra Identities', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Algebra — Must Know Identities</h2>
<div class="formula-box">(a+b)² = a²+2ab+b²</div>
<div class="formula-box">(a-b)² = a²-2ab+b²</div>
<div class="formula-box">(a+b)(a-b) = a²-b²</div>
<div class="formula-box">(a+b)³ = a³+3a²b+3ab²+b³</div>
<div class="formula-box">a³+b³ = (a+b)(a²-ab+b²)</div>
<div class="formula-box">a³-b³ = (a-b)(a²+ab+b²)</div>
<div class="formula-box">a³+b³+c³-3abc = (a+b+c)(a²+b²+c²-ab-bc-ca)</div>
<div class="formula-box">If a+b+c=0 → a³+b³+c³ = 3abc</div>
<div class="formula-box">Quadratic: ax²+bx+c=0 → x = (-b ± √(b²-4ac))/2a</div>`};

NOTES['maths-geo'] = {title:'📐 Geometry Formulas', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Geometry Quick Reference</h2>
<div class="formula-box">Sum of angles of triangle = 180° | Quadrilateral = 360°</div>
<div class="formula-box">Exterior angle = Sum of 2 non-adjacent interior angles</div>
<div class="formula-box">Pythagoras: a²+b²=c² (c = hypotenuse)</div>
<div class="formula-box">Pythagorean triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25)</div>
<div class="formula-box">Sum of interior angles of n-sided polygon = (n-2)×180°</div>
<div class="formula-box">Centroid divides median in 2:1 from vertex</div>
<div class="formula-box">Angle in semicircle = 90° (Thales' theorem)</div>
<div class="formula-box">Inscribed angle = half of central angle on same arc</div>
<div class="formula-box">Tangent ⊥ radius at point of tangency</div>
<div class="formula-box">Two tangents from external point are equal in length</div>`};

NOTES['maths-mensuration'] = {title:'📐 Mensuration Formulas', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Mensuration — All Shapes</h2>
<table class="notes-table"><tr><th>Shape</th><th>Area</th><th>Perimeter/Volume</th></tr>
<tr><td>Square (a)</td><td>a²</td><td>4a</td></tr>
<tr><td>Rectangle (l,b)</td><td>l×b</td><td>2(l+b)</td></tr>
<tr><td>Triangle (b,h)</td><td>½×b×h</td><td>a+b+c</td></tr>
<tr><td>Equilateral △ (a)</td><td>(√3/4)a²</td><td>3a</td></tr>
<tr><td>Circle (r)</td><td>πr²</td><td>2πr</td></tr>
<tr><td>Trapezium</td><td>½(a+b)h</td><td>—</td></tr>
<tr><td>Rhombus (d1,d2)</td><td>d1×d2/2</td><td>4×side</td></tr>
<tr><td>Cube (a)</td><td>6a² (TSA)</td><td>V=a³</td></tr>
<tr><td>Cuboid (l,b,h)</td><td>2(lb+bh+hl)</td><td>V=lbh</td></tr>
<tr><td>Cylinder (r,h)</td><td>2πr(r+h)</td><td>V=πr²h</td></tr>
<tr><td>Cone (r,h,l)</td><td>πr(r+l)</td><td>V=(1/3)πr²h</td></tr>
<tr><td>Sphere (r)</td><td>4πr²</td><td>V=(4/3)πr³</td></tr>
<tr><td>Hemisphere (r)</td><td>3πr²</td><td>V=(2/3)πr³</td></tr>
</table>`};

NOTES['maths-trig'] = {title:'📐 Trigonometry', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Trigonometry Reference</h2>
<table class="notes-table"><tr><th>Angle</th><th>sin</th><th>cos</th><th>tan</th></tr>
<tr><td>0°</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>30°</td><td>1/2</td><td>√3/2</td><td>1/√3</td></tr>
<tr><td>45°</td><td>1/√2</td><td>1/√2</td><td>1</td></tr>
<tr><td>60°</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>
<tr><td>90°</td><td>1</td><td>0</td><td>∞</td></tr>
</table>
<div class="formula-box">sin²θ + cos²θ = 1</div>
<div class="formula-box">1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ</div>
<div class="formula-box">sin(90°-θ) = cosθ | cos(90°-θ) = sinθ</div>
<div class="formula-box">sin(A+B) = sinA cosB + cosA sinB</div>
<div class="formula-box">Height & Distance: tan θ = height / distance</div>`};

NOTES['gk-history'] = {title:'📅 Important Dates', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Important Dates in Indian History</h2>
<table class="notes-table"><tr><th>Year</th><th>Event</th></tr>
<tr><td>1526</td><td>First Battle of Panipat — Babur defeats Ibrahim Lodi</td></tr>
<tr><td>1757</td><td>Battle of Plassey — British defeat Siraj-ud-Daulah</td></tr>
<tr><td>1764</td><td>Battle of Buxar</td></tr>
<tr><td>1857</td><td>First War of Independence (Sepoy Mutiny)</td></tr>
<tr><td>1885</td><td>Indian National Congress founded (Bombay)</td></tr>
<tr><td>1905</td><td>Partition of Bengal by Lord Curzon</td></tr>
<tr><td>1915</td><td>Gandhi returns to India</td></tr>
<tr><td>1919</td><td>Jallianwala Bagh Massacre | Rowlatt Act</td></tr>
<tr><td>1920</td><td>Non-Cooperation Movement launched</td></tr>
<tr><td>1930</td><td>Dandi March (Salt Satyagraha)</td></tr>
<tr><td>1942</td><td>Quit India Movement</td></tr>
<tr><td>1947</td><td>Independence (Aug 15) | First Indo-Pak War</td></tr>
<tr><td>1950</td><td>Constitution comes into force (Jan 26)</td></tr>
<tr><td>1962</td><td>Sino-Indian War</td></tr>
<tr><td>1965</td><td>Second Indo-Pak War</td></tr>
<tr><td>1971</td><td>Bangladesh Liberation War | INS Vikrant deployed</td></tr>
<tr><td>1984</td><td>Operation Blue Star | Operation Meghdoot (Siachen)</td></tr>
<tr><td>1998</td><td>Operation Shakti — Pokhran nuclear tests</td></tr>
<tr><td>1999</td><td>Kargil War — Operation Vijay</td></tr>
<tr><td>2019</td><td>Mission Shakti ASAT test | Balakot airstrike</td></tr>
<tr><td>2022</td><td>INS Vikrant commissioned</td></tr>
<tr><td>2023</td><td>Chandrayaan-3 Moon landing (Aug 23)</td></tr>
</table>`};

NOTES['gk-geo'] = {title:'🗺️ Rivers & Mountains', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">India — Geography Quick Reference</h2>
<table class="notes-table"><tr><th>Feature</th><th>Details</th></tr>
<tr><td>Longest river (India)</td><td>Ganga (~2525 km) — originates Gangotri</td></tr>
<tr><td>Largest state (area)</td><td>Rajasthan</td></tr>
<tr><td>Longest coastline state</td><td>Gujarat (~1600 km)</td></tr>
<tr><td>Highest peak (India)</td><td>Kanchenjunga (8586m) — India-Nepal border</td></tr>
<tr><td>Highest waterfall</td><td>Kunchikal Falls, Karnataka (455m)</td></tr>
<tr><td>Largest freshwater lake</td><td>Wular Lake, J&K</td></tr>
<tr><td>Standard Meridian</td><td>82.5°E (Mirzapur, UP)</td></tr>
<tr><td>Siachen Glacier</td><td>Karakoram range, Ladakh</td></tr>
<tr><td>LOC</td><td>India-Pakistan (J&K)</td></tr>
<tr><td>LAC</td><td>India-China</td></tr>
<tr><td>Palk Strait</td><td>India-Sri Lanka</td></tr>
<tr><td>Nathu La Pass</td><td>Sikkim — connects India-China</td></tr>
<tr><td>Rohtang Pass</td><td>Himachal Pradesh — Manali to Leh</td></tr>
<tr><td>Thar Desert</td><td>Rajasthan (Great Indian Desert)</td></tr>
</table>`};

NOTES['ssb-overview'] = {title:'🎖️ SSB Overview', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">SSB — 5-Day Schedule</h2>
<table class="notes-table"><tr><th>Day</th><th>Stage</th><th>Tests</th></tr>
<tr><td>Day 1</td><td>Screening</td><td>OIR Test + PPDT</td></tr>
<tr><td>Day 2</td><td>Psychology</td><td>TAT + WAT + SRT + SD</td></tr>
<tr><td>Day 3-4</td><td>GTO</td><td>GD, GPE, PGT, HGT, IO, Command Task, FGT, Lecturette</td></tr>
<tr><td>Day 3-5</td><td>Personal Interview</td><td>IO Interview (2-3 hours)</td></tr>
<tr><td>Day 5</td><td>Conference</td><td>All assessors final decision</td></tr>
</table>
<div style="background:rgba(201,168,76,.08);border-radius:8px;padding:1rem;margin-top:1rem;border:1px solid rgba(201,168,76,.2)">
<div style="color:var(--gold-light);font-weight:600;margin-bottom:.8rem">Golden Rules</div>
<div style="color:#ccc;line-height:1.8;font-size:.9rem">
✅ Be natural and consistent in all stages<br>
✅ Show OLQs organically — never fake<br>
✅ In GTO, help group achieve goal — not a lone wolf<br>
✅ Fill PIQ form honestly — IO will question everything<br>
✅ Read newspaper daily for 3 months before SSB<br>
✅ Physical fitness matters — start 3 months before
</div></div>`};

NOTES['ssb-tat'] = {title:'🖼️ TAT/WAT/SRT Tips', content:`
<h2 style="color:white;font-family:Rajdhani,sans-serif;margin-bottom:1rem">Psychology Tests — Tips</h2>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">TAT Tips <span class="acc-arrow">▼</span></div>
<div class="acc-body" style="display:none">
<ul style="padding-left:1.2rem;color:#ccc;line-height:1.9;font-size:.9rem">
<li>Hero must be <strong style="color:var(--gold-light)">positive, active, decisive</strong></li>
<li>Story structure: Background → Problem → Hero's action → Positive outcome</li>
<li>Hero should help others and show initiative</li>
<li>Avoid: death, failure, passive hero, negative themes</li>
<li>Use military/leadership themes when possible</li>
</ul></div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">WAT Tips <span class="acc-arrow">▼</span></div>
<div class="acc-body" style="display:none">
<ul style="padding-left:1.2rem;color:#ccc;line-height:1.9;font-size:.9rem">
<li>Write the FIRST positive sentence that comes to mind</li>
<li>Sentences should be action-oriented and constructive</li>
<li>Avoid negative associations: War → "War destroys" is bad | "War brings sacrifice for peace" is better</li>
<li>Practice daily with random words</li>
</ul></div></div>
<div class="accordion"><div class="acc-head" onclick="toggleAcc(this)">SRT Tips <span class="acc-arrow">▼</span></div>
<div class="acc-body" style="display:none">
<ul style="padding-left:1.2rem;color:#ccc;line-height:1.9;font-size:.9rem">
<li>Show: Initiative, Helping tendency, Leadership, Presence of mind</li>
<li>Always take ACTION — never say "I would wait and see"</li>
<li>Consider others' safety before your own</li>
<li>Keep responses brief: 1-2 sentences per situation</li>
</ul></div></div>`};

// ── RENDER FUNCTIONS ──────────────────────────────────────
function showNote(id, el) {
  currentNote = id;
  if (el) {
    document.querySelectorAll('.ns-item').forEach(i => i.classList.remove('active'));
    el.classList.add('active');
  }
  const note = NOTES[id];
  if (!note) { document.getElementById('noteContent').innerHTML = '<p style="color:#555">Note not found.</p>'; return; }
  document.getElementById('noteContent').innerHTML = note.content;
}

function toggleAcc(head) {
  const body = head.nextElementSibling;
  const arrow = head.querySelector('.acc-arrow');
  const open = body.style.display === 'block';
  body.style.display = open ? 'none' : 'block';
  if (arrow) arrow.textContent = open ? '▼' : '▲';
}

function searchNotes() {
  const q = document.getElementById('notesSearch').value.toLowerCase();
  if (!q) { showNote(currentNote, null); return; }
  let results = '';
  Object.entries(NOTES).forEach(([id, note]) => {
    const text = note.content.replace(/<[^>]+>/g, ' ');
    if (text.toLowerCase().includes(q)) {
      const idx = text.toLowerCase().indexOf(q);
      const snippet = text.slice(Math.max(0, idx - 50), idx + 150);
      results += `<div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:1rem;margin-bottom:1rem;border:1px solid rgba(255,255,255,0.08)">
        <div style="color:var(--gold-light);font-weight:600;margin-bottom:.5rem">${note.title}</div>
        <div style="color:#888;font-size:.85rem">...${snippet}...</div>
        <button class="btn btn-outline" onclick="showNote('${id}',null)" style="margin-top:.8rem;font-size:.82rem">View Full Note →</button>
      </div>`;
    }
  });
  document.getElementById('noteContent').innerHTML = results || '<p style="color:#555">No results found.</p>';
}

document.addEventListener('DOMContentLoaded', () => {
  showNote('eng-grammar', document.querySelector('.ns-item'));
});
