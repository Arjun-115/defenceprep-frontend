const API = typeof API_BASE !== 'undefined' ? API_BASE : 'http://localhost:8000/api';

function toggleMenu() { document.querySelector('.nav-links').classList.toggle('open'); }

const FLASHCARD_TOPICS = {
  vocabulary: {
    name: 'CDS Vocabulary', icon: '📖', color: '#4a5c2f',
    cards: [
      {front:'BENEVOLENT', back:'Kind, generous, well-meaning. "The benevolent officer helped his troops."'},
      {front:'EPHEMERAL', back:'Lasting for a very short time. "The ephemeral nature of life."'},
      {front:'LOQUACIOUS', back:'Tending to talk a great deal; talkative. "A loquacious candidate."'},
      {front:'TACITURN', back:'Reserved or uncommunicative in speech. "The taciturn general spoke rarely."'},
      {front:'PERSPICACIOUS', back:'Having a ready insight; shrewd. "A perspicacious judge."'},
      {front:'VERBOSE', back:'Using more words than needed; wordy. "A verbose explanation."'},
      {front:'OSTENTATIOUS', back:'Showy; designed to impress. "Ostentatious display of wealth."'},
      {front:'AMELIORATE', back:'To make something bad or unsatisfactory better. "Ameliorate the situation."'},
      {front:'COGENT', back:'Clear, logical, and convincing. "A cogent argument."'},
      {front:'PRUDENT', back:'Acting with care and thought for the future. "A prudent decision."'},
      {front:'VACILLATE', back:'Waver between different opinions. "He vacillated between the two choices."'},
      {front:'INEXORABLE', back:'Impossible to stop or prevent. "The inexorable march of time."'},
      {front:'AUSPICIOUS', back:'Conducive to success; favorable. "An auspicious beginning."'},
      {front:'INSOLENT', back:'Showing rude and arrogant lack of respect. "An insolent reply."'},
      {front:'GREGARIOUS', back:'Fond of company; sociable. "A gregarious personality."'},
      {front:'PERNICIOUS', back:'Having a harmful effect in a gradual subtle way. "A pernicious influence."'},
      {front:'TENACIOUS', back:'Holding firmly to something. "Tenacious in his pursuit."'},
      {front:'VORACIOUS', back:'Having a very eager approach to an activity. "A voracious reader."'},
      {front:'ACRIMONY', back:'Bitterness or ill feeling. "The dispute ended in acrimony."'},
      {front:'SYCOPHANT', back:'A person who acts obsequiously to gain advantage. "A political sycophant."'},
      {front:'EQUANIMITY', back:'Mental calmness under pressure. "Face adversity with equanimity."'},
      {front:'RECALCITRANT', back:'Having an obstinately uncooperative attitude. "A recalcitrant soldier."'},
      {front:'SAGACIOUS', back:'Having or showing keen mental discernment. "A sagacious leader."'},
      {front:'CONCOMITANT', back:'Naturally accompanying or associated. "Concomitant risks."'},
      {front:'PERFIDIOUS', back:'Deceitful and untrustworthy. "A perfidious ally."'},
      {front:'INTREPID', back:'Fearless; adventurous. "An intrepid warrior."'},
      {front:'LACONIC', back:'Using very few words. "A laconic reply."'},
      {front:'NEFARIOUS', back:'Wicked or criminal. "Nefarious activities."'},
      {front:'OBDURATE', back:'Stubbornly refusing to change. "Obdurate resistance."'},
      {front:'PELLUCID', back:'Translucently clear. "Pellucid water."'},
      {front:'QUERULOUS', back:'Complaining in a petulant way. "A querulous tone."'},
      {front:'SARDONIC', back:'Grimly mocking or cynical. "A sardonic smile."'},
      {front:'TRUCULENT', back:'Eager to argue; aggressively defiant. "A truculent attitude."'},
      {front:'UMBRAGE', back:'Offence or annoyance. "Take umbrage at a remark."'},
      {front:'VERACIOUS', back:'Speaking or representing the truth. "A veracious account."'},
      {front:'WANTON', back:'Deliberate and unprovoked. "Wanton destruction."'},
      {front:'ZEALOUS', back:'Having great energy or enthusiasm. "Zealous in his duty."'},
      {front:'ABSCOND', back:'Leave hurriedly and secretly. "Abscond with the funds."'},
      {front:'BELLIGERENT', back:'Hostile and aggressive. "A belligerent nation."'},
      {front:'CAPITULATE', back:'Cease to resist; give in. "Capitulate to demands."'},
      {front:'DISPARATE', back:'Essentially different; having no common ground. "Disparate views."'},
      {front:'EXACERBATE', back:'Make a problem worse. "Exacerbate tensions."'},
      {front:'FURTIVE', back:'Attempting to avoid notice. "A furtive glance."'},
      {front:'GARRULOUS', back:'Excessively talkative, esp. on trivial matters. "A garrulous officer."'},
      {front:'HARBINGER', back:'A person or thing signalling what is to come. "A harbinger of change."'},
      {front:'IMPEDE', back:'Delay or prevent by obstruction. "Impede progress."'},
      {front:'JOCULAR', back:'Fond of joking; playful. "A jocular manner."'},
      {front:'KINDLE', back:'Arouse or inspire an emotion. "Kindle enthusiasm."'},
      {front:'LETHARGY', back:'Lack of energy and enthusiasm. "Lethargy after a meal."'},
      {front:'MAGNANIMOUS', back:'Very generous or forgiving. "A magnanimous victory."'},
    ]
  },

  constitution: {
    name: 'Constitution Articles', icon: '⚖️', color: '#2e4a6e',
    cards: [
      {front:'Article 1', back:'India shall be a Union of States.'},
      {front:'Article 12', back:'Definition of "State" for Fundamental Rights purposes.'},
      {front:'Article 13', back:'Laws inconsistent with Fundamental Rights are void.'},
      {front:'Article 14', back:'Right to Equality before law and equal protection.'},
      {front:'Article 15', back:'Prohibition of discrimination on grounds of religion, race, caste, sex, or place of birth.'},
      {front:'Article 16', back:'Equality of opportunity in public employment.'},
      {front:'Article 17', back:'Abolition of Untouchability.'},
      {front:'Article 18', back:'Abolition of Titles (except military/academic).'},
      {front:'Article 19', back:'Six fundamental freedoms: speech, assembly, association, movement, residence, profession.'},
      {front:'Article 20', back:'Protection in respect of conviction for offences.'},
      {front:'Article 21', back:'Protection of life and personal liberty.'},
      {front:'Article 21A', back:'Right to Education for children 6–14 years (86th Amendment).'},
      {front:'Article 22', back:'Protection against arbitrary arrest and detention.'},
      {front:'Article 23', back:'Prohibition of traffic in human beings and forced labour.'},
      {front:'Article 24', back:'Prohibition of employment of children in factories.'},
      {front:'Article 25', back:'Freedom of conscience and free profession of religion.'},
      {front:'Article 32', back:'Right to Constitutional Remedies — "Heart of the Constitution" (Ambedkar).'},
      {front:'Article 40', back:'Organisation of village panchayats (DPSP).'},
      {front:'Article 44', back:'Uniform Civil Code (DPSP).'},
      {front:'Article 51A', back:'Fundamental Duties of citizens (added by 42nd Amendment).'},
      {front:'Article 52', back:'There shall be a President of India.'},
      {front:'Article 53', back:'Executive power vested in the President.'},
      {front:'Article 61', back:'Procedure for impeachment of the President.'},
      {front:'Article 63', back:'There shall be a Vice-President of India.'},
      {front:'Article 74', back:'Council of Ministers to aid and advise the President.'},
      {front:'Article 76', back:'Attorney General of India.'},
      {front:'Article 79', back:'Constitution of Parliament: President + Rajya Sabha + Lok Sabha.'},
      {front:'Article 108', back:'Joint sitting of both Houses of Parliament.'},
      {front:'Article 110', back:'Definition of Money Bills.'},
      {front:'Article 112', back:'Annual Financial Statement (Union Budget).'},
      {front:'Article 123', back:'Power of President to promulgate Ordinances.'},
      {front:'Article 124', back:'Establishment of Supreme Court.'},
      {front:'Article 148', back:'Comptroller and Auditor General of India.'},
      {front:'Article 153', back:'Governors of States.'},
      {front:'Article 161', back:'Power of Governor to grant pardons.'},
      {front:'Article 213', back:'Power of Governor to promulgate Ordinances.'},
      {front:'Article 214', back:'High Courts for States.'},
      {front:'Article 226', back:'Power of High Courts to issue writs.'},
      {front:'Article 280', back:'Finance Commission.'},
      {front:'Article 315', back:'Public Service Commissions for the Union and States.'},
      {front:'Article 324', back:'Election Commission of India.'},
      {front:'Article 343', back:'Official language of the Union — Hindi.'},
      {front:'Article 352', back:'National Emergency (on grounds of war/external aggression/armed rebellion).'},
      {front:'Article 356', back:"President's Rule in States (State Emergency)."},
      {front:'Article 360', back:'Financial Emergency.'},
      {front:'Article 368', back:'Power of Parliament to amend the Constitution.'},
      {front:'Article 370', back:'Special status of Jammu & Kashmir (abrogated in 2019).'},
      {front:'Preamble', back:'WE THE PEOPLE OF INDIA… Sovereign, Socialist, Secular, Democratic Republic… Justice, Liberty, Equality, Fraternity.'},
      {front:'42nd Amendment 1976', back:'Added Socialist, Secular to Preamble; added Fundamental Duties (Part IVA).'},
      {front:'44th Amendment 1978', back:'Restored right to life (Art 21); removed Right to Property as FR.'},
      {front:'73rd Amendment 1992', back:'Constitutional status to Panchayati Raj Institutions.'},
    ]
  },
  battles: {
    name: 'Important Battles', icon: '⚔️', color: '#5c2e2e',
    cards: [
      {front:'Battle of Plassey (1757)', back:'East India Company (Clive) vs Siraj-ud-Daula. British victory — marked start of British rule in India.'},
      {front:'Battle of Buxar (1764)', back:'British vs Mughal emperor + Nawabs. Treaty of Allahabad; consolidated British power.'},
      {front:'First Battle of Panipat (1526)', back:'Babur vs Ibrahim Lodi. Babur won — founded Mughal Empire.'},
      {front:'Second Battle of Panipat (1556)', back:"Akbar's forces (Bairam Khan) vs Hemu. Mughal victory; Akbar consolidated power."},
      {front:'Third Battle of Panipat (1761)', back:'Marathas vs Afghan Ahmad Shah Durrani. Maratha defeat — checked their expansion.'},
      {front:'Battle of Talikota (1565)', back:'Deccan Sultanates vs Vijayanagara Empire. End of Vijayanagara Empire.'},
      {front:'Battle of Haldighati (1576)', back:'Akbar\'s forces vs Maharana Pratap. Inconclusive; Maharana continued resistance.'},
      {front:'Battle of Wandiwash (1760)', back:'British vs French. British victory ended French power in India.'},
      {front:'First Anglo-Mysore War (1767-69)', back:'British vs Hyder Ali. Hyder Ali won; Treaty of Madras.'},
      {front:'Fourth Anglo-Mysore War (1799)', back:'British vs Tipu Sultan. Tipu Sultan killed; fall of Mysore to British.'},
      {front:'First Anglo-Maratha War (1775-82)', back:'British vs Marathas. Treaty of Salbai; status quo restored.'},
      {front:'Third Anglo-Maratha War (1817-18)', back:'British vs Marathas. British victory; end of Maratha Confederacy.'},
      {front:'Battle of Khyber Pass (1839)', back:'First Anglo-Afghan War. Britain entered Afghanistan.'},
      {front:'Battle of Saraighat (1671)', back:'Ahom Kingdom vs Mughal forces. Ahom victory under Lachit Borphukan.'},
      {front:'Indo-Pak War 1947', back:'First war over Kashmir. Ended with UN ceasefire; LoC established.'},
      {front:'Indo-Pak War 1965', back:'Operation Gibraltar; Rann of Kutch. Tashkent Agreement; status quo restored.'},
      {front:'Indo-Pak War 1971', back:'Liberation of Bangladesh. Pakistan surrendered; 93,000 POWs. Simla Agreement 1972.'},
      {front:'Kargil War 1999', back:'Operation Vijay. Pakistan intruded at LoC; India recaptured peaks by July 1999.'},
      {front:'Operation Trident 1971', back:'Indian Navy missile attack on Karachi harbour. 4 December — observed as Navy Day.'},
      {front:'Battle of Longewala (1971)', back:'23 Indian soldiers repelled Pakistani armoured column. Depicted in film "Border".'},
      {front:'Battle of Rezang La (1962)', back:'13 Kumaon Regiment vs PLA. Company held against thousands; Maj. Shaitan Singh died.'},
      {front:'Battle of Walong (1962)', back:'India vs China on Eastern front. India pushed back.'},
      {front:'Operation Pawan (1987-90)', back:'Indian Peacekeeping Force (IPKF) in Sri Lanka against LTTE.'},
      {front:'Operation Meghdoot (1984)', back:'India secured Siachen Glacier before Pakistan could. Siachen operation begins.'},
      {front:'Battle of Marathon (490 BCE)', back:'Greeks vs Persians. Greek victory; messenger ran to Athens — origin of marathon.'},
      {front:'Battle of Thermopylae (480 BCE)', back:'300 Spartans (King Leonidas) vs Persian army. Greeks fell but delayed Persians.'},
      {front:'Battle of Waterloo (1815)', back:'British-led allies vs Napoleon Bonaparte. Napoleon defeated; exiled to St. Helena.'},
      {front:'Battle of Stalingrad (1942-43)', back:'Nazi Germany vs Soviet Union. German 6th Army surrendered — turning point of WW2.'},
      {front:'Battle of Midway (1942)', back:'USA vs Japan (Pacific). US victory — turned tide in Pacific War.'},
      {front:'D-Day / Operation Overlord (1944)', back:'Allied invasion of Normandy, France. Largest amphibious operation in history.'},
      {front:'Battle of El Alamein (1942)', back:'British (Montgomery) vs Rommel (Afrika Korps). British victory; North Africa campaign turned.'},
      {front:'Battle of Imphal/Kohima (1944)', back:'British-Indian forces vs Japan. Japanese defeated — "turning point of the Burma campaign".'},
      {front:'Operation Polo (1948)', back:'Indian military action to annex Hyderabad State into India.'},
      {front:'Battle of Haifa (1918)', back:'Indian cavalry (Mysore Lancers) liberated Haifa from Ottoman/German forces.'},
      {front:'Battle of Saragarhi (1897)', back:'21 Sikhs of 36th Sikh Regiment vs 10,000 tribesmen. Fought to last man.'},
    ]
  },
  defence: {
    name: 'Defence Terminology', icon: '🎖️', color: '#1e3a5f',
    cards: [
      {front:'CDS (Combined Defence Services)', back:'Exam conducted by UPSC for entry into IMA, INA, AFA, OTA as officers.'},
      {front:'SSB (Services Selection Board)', back:'5-day selection process to assess officer qualities through psychological tests and interviews.'},
      {front:'DRDO', back:'Defence Research and Development Organisation — apex R&D body for India\'s defence technology.'},
      {front:'HAL', back:'Hindustan Aeronautics Limited — PSU manufacturing aircraft, helicopters, engines for Indian military.'},
      {front:'BEL', back:'Bharat Electronics Limited — defence electronics manufacturer.'},
      {front:'OFB (Ordnance Factory Board)', back:'Was network of 41 ordnance factories; corporatised into 7 DPSUs in 2021.'},
      {front:'LOC / LAC / IB', back:'Line of Control (Pakistan), Line of Actual Control (China), International Boundary (recognised border).'},
      {front:'QUAD', back:'Quadrilateral Security Dialogue: India, USA, Japan, Australia — strategic cooperation forum.'},
      {front:'SCO', back:'Shanghai Cooperation Organisation — security and trade bloc; India member since 2017.'},
      {front:'BRICS', back:'Brazil, Russia, India, China, South Africa — economic cooperation grouping.'},
      {front:'NATO', back:'North Atlantic Treaty Organisation — Western military alliance of 31 countries.'},
      {front:'MTCR', back:'Missile Technology Control Regime — India joined 2016. Controls missile exports.'},
      {front:'NSG', back:'Nuclear Suppliers Group — controls nuclear technology exports. India aspirant member.'},
      {front:'IAEA', back:'International Atomic Energy Agency — UN nuclear watchdog based in Vienna.'},
      {front:'MBT (Main Battle Tank)', back:'India\'s MBT is Arjun (domestic) and T-90 Bhishma (Russian). Primary ground combat vehicle.'},
      {front:'SSBN', back:'Ship Submersible Ballistic Nuclear — nuclear-powered submarine carrying ballistic missiles. India: INS Arihant, INS Arighaat.'},
      {front:'UAV / UCAV', back:'Unmanned Aerial Vehicle / Unmanned Combat Aerial Vehicle. India operates Heron, Predator B.'},
      {front:'MANPADS', back:'Man-Portable Air Defence Systems — shoulder-fired surface-to-air missiles.'},
      {front:'EW (Electronic Warfare)', back:'Use of electromagnetic spectrum to attack/disrupt enemy systems.'},
      {front:'Tri-Services', back:'Army, Navy, Air Force — India\'s three armed services under MoD.'},
      {front:'Chiefs of Staff Committee', back:'Chairman: CDS. Members: Army Chief, Navy Chief, Air Chief. Advises on tri-service matters.'},
      {front:'IMA (Indian Military Academy)', back:'Located in Dehradun; trains Army officers. Motto: "Veer Bhogya Vasundhara."'},
      {front:'NDA (National Defence Academy)', back:'Located in Khadakwasla, Pune. Joint training for Army, Navy, Air Force cadets.'},
      {front:'AFCAT', back:'Air Force Common Admission Test — for Short Service Commission in IAF.'},
      {front:'AFSB', back:'Air Force Selection Board — SSB equivalent for IAF.'},
      {front:'MCTE', back:'Military College of Telecommunication Engineering, Mhow.'},
      {front:'CLAWS', back:'Centre for Land Warfare Studies — Indian Army think tank.'},
      {front:'IDSA/MP-IDSA', back:'Manohar Parrikar Institute for Defence Studies and Analyses — defence think tank, New Delhi.'},
      {front:'Integrated Theatre Commands', back:'India reforming military into unified commands: Air Defence, Maritime, Land. CDS driving.'},
      {front:'ASAT (Anti-Satellite)', back:'Weapon that destroys/disables satellites. India demonstrated in Mission Shakti (2019).'},
      {front:'BrahMos', back:'Supersonic cruise missile (290+ km / now 450+ km). Joint venture India-Russia. World\'s fastest cruise missile.'},
      {front:'Agni series', back:'India\'s ballistic missile series: Agni-I to Agni-V (ICBM range). Agni-V = 5000+ km, MIRV capable.'},
      {front:'Prithvi', back:'Short-range surface-to-surface ballistic missile. Range: 150–350 km.'},
      {front:'K-4 / K-15 Sagarika', back:'Submarine-launched ballistic missiles for India\'s nuclear triad.'},
      {front:'Tejas', back:'Indian light combat aircraft made by HAL. Mk1A variant ordered by IAF in large numbers.'},
      {front:'MMRCA (Rafale)', back:'Medium Multi-Role Combat Aircraft. India bought 36 Rafale jets from France.'},
      {front:'Exercise Tasman Saber', back:'Tri-lateral exercise — India, USA, Australia.'},
      {front:'Exercise Malabar', back:'Naval exercise — India, USA, Japan.'},
      {front:'Exercise Shakti', back:'Army exercise — India and France.'},
      {front:'Exercise Yudh Abhyas', back:'Army exercise — India and USA.'},
      {front:'Exercise Indra', back:'Exercise — India and Russia (Army/Navy/Air Force).'},
    ]
  },
  dates: {
    name: 'Important Dates', icon: '📅', color: '#4a3a1e',
    cards: [
      {front:'15 August', back:'Independence Day of India (1947).'},
      {front:'26 January', back:'Republic Day of India — Constitution came into force (1950).'},
      {front:'26 November', back:'Constitution Day (Samvidhan Divas) — Constitution adopted (1949). Also Law Day.'},
      {front:'2 October', back:'Gandhi Jayanti — Mahatma Gandhi\'s birth anniversary.'},
      {front:'14 November', back:'Children\'s Day — Jawaharlal Nehru\'s birthday.'},
      {front:'4 December', back:'Indian Navy Day — Operation Trident against Karachi (1971).'},
      {front:'8 October', back:'Indian Air Force Day (1932).'},
      {front:'15 January', back:'Indian Army Day — Gen. K.M. Cariappa became first Indian C-in-C (1949).'},
      {front:'26 July', back:'Kargil Vijay Diwas (1999) — India recaptured all Kargil peaks.'},
      {front:'25 July', back:'All India Services Day — IAS, IPS, IFoS.'},
      {front:'1 June', back:'Global Parents Day / National Parents Day.'},
      {front:'21 March', back:'World Forestry Day.'},
      {front:'22 April', back:'Earth Day.'},
      {front:'5 June', back:'World Environment Day.'},
      {front:'24 October', back:'United Nations Day (founded 1945).'},
      {front:'10 December', back:'Human Rights Day — Universal Declaration adopted (1948).'},
      {front:'11 November', back:'Armistice Day / Veterans Day — WW1 ended (1918).'},
      {front:'12 January', back:'National Youth Day — Swami Vivekananda\'s birthday.'},
      {front:'23 January', back:'Netaji Subhas Chandra Bose Jayanti.'},
      {front:'28 February', back:'National Science Day — CV Raman discovered Raman Effect (1928).'},
      {front:'1 May', back:'International Labour Day / Maharashtra Day / Gujarat Day.'},
      {front:'18 May', back:'International Museum Day. Also: Operation Shakti (Pokhran nuclear test, 1998).'},
      {front:'21 June', back:'International Yoga Day (UN declared 2015).'},
      {front:'7 August', back:'National Handloom Day.'},
      {front:'7 September', back:'Brazilian Independence Day — also relevant for BRICS discussions.'},
      {front:'2 September 2022', back:'INS Vikrant commissioned — India\'s first indigenous aircraft carrier.'},
      {front:'23 August 2023', back:'Chandrayaan-3 lunar south pole landing. India 4th nation to land on Moon.'},
      {front:'18 March 2019', back:'Mission Shakti — India\'s first ASAT test.'},
      {front:'18 May 1974', back:"India's first nuclear test — Smiling Buddha, Pokhran."},
      {front:'11 May 1998', back:'Operation Shakti — India declares itself a nuclear weapons state.'},
      {front:'16 December 1971', back:'Pakistan signed Instrument of Surrender — Bangladesh liberation.'},
      {front:'22 July 2019', back:'Chandrayaan-2 launch.'},
      {front:'1 October 2019', back:'National Voluntary Blood Donation Day.'},
      {front:'29 August', back:'National Sports Day — Major Dhyan Chand\'s birthday.'},
      {front:'13 April 1919', back:'Jallianwala Bagh massacre.'},
      {front:'12 March 1930', back:'Dandi March begins (Salt Satyagraha).'},
      {front:'8 August 1942', back:'Quit India Movement launched.'},
      {front:'14 June', back:'World Blood Donor Day.'},
      {front:'5 September', back:"Teachers' Day — Dr. S. Radhakrishnan's birthday."},
      {front:'31 October', back:'Rashtriya Ekta Diwas — Sardar Patel\'s birthday. National Unity Day.'},
      {front:'11 January', back:'Lal Bahadur Shastri\'s death anniversary. Also Tashkent Agreement signed (1966).'},
      {front:'11 September 1893', back:"Swami Vivekananda's Chicago speech at World's Parliament of Religions."},
      {front:'30 January 1948', back:'Mahatma Gandhi assassinated by Nathuram Godse.'},
      {front:'1 September 1939', back:'World War II begins — Germany invades Poland.'},
      {front:'6 August 1945', back:'First atomic bomb dropped on Hiroshima.'},
      {front:'9 August 1945', back:'Second atomic bomb dropped on Nagasaki.'},
      {front:'8 May 1945', back:'VE Day — Nazi Germany surrendered ending WW2 in Europe.'},
      {front:'2 September 1945', back:'VJ Day — Japan surrendered ending WW2.'},
      {front:'26 June 1945', back:'UN Charter signed in San Francisco.'},
      {front:'24 April 2024', back:'National Panchayati Raj Day.'},
    ]
  }
};

let currentDeck = [];
let currentIndex = 0;
let isFlipped = false;
let known = 0;
let dontKnow = 0;
let currentTopicKey = '';
let weakCards = [];

const PROGRESS_KEY = 'defenceprep_flashcard_progress';

function loadFlashProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch { return {}; }
}
function saveFlashProgress(key, known, total) {
  const p = loadFlashProgress();
  p[key] = {known, total, date: new Date().toISOString()};
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

function renderTopicGrid() {
  const fp = loadFlashProgress();
  document.getElementById('topicGrid').innerHTML = Object.entries(FLASHCARD_TOPICS).map(([key, topic]) => {
    const progress = fp[key];
    const pct = progress ? Math.round((progress.known / progress.total) * 100) : 0;
    return `<div class="tp-card" onclick="startDeck('${key}')">
      <div class="tp-icon">${topic.icon}</div>
      <div class="tp-name">${topic.name}</div>
      <div class="tp-count">${topic.cards.length} cards</div>
      <div class="tp-progress-bar">
        <div class="tp-progress-fill" style="width:${pct}%"></div>
      </div>
      ${progress ? `<div style="font-size:0.75rem;color:var(--text-light);margin-top:4px">${pct}% mastered</div>` : ''}
    </div>`;
  }).join('');
}

function startDeck(key) {
  currentTopicKey = key;
  const topic = FLASHCARD_TOPICS[key];
  currentDeck = [...topic.cards].sort(() => Math.random() - 0.5);
  currentIndex = 0; isFlipped = false; known = 0; dontKnow = 0; weakCards = [];

  document.getElementById('topicPicker').classList.add('hidden');
  document.getElementById('fcSession').classList.remove('hidden');
  document.getElementById('fcActions').classList.remove('hidden');
  document.getElementById('fcComplete').classList.add('hidden');
  document.getElementById('fcCard').classList.remove('hidden');

  document.getElementById('fcTopicName').textContent = topic.name;
  renderCard();
  updateProgress();
}

function renderCard() {
  if (currentIndex >= currentDeck.length) { showComplete(); return; }
  const card = currentDeck[currentIndex];
  document.getElementById('fcFrontText').textContent = card.front;
  document.getElementById('fcBackText').textContent = card.back;
  const inner = document.getElementById('fcCardInner');
  inner.classList.remove('flipped', 'swipe-right', 'swipe-left');
  isFlipped = false;
}

function flipCard() {
  if (currentIndex >= currentDeck.length) return;
  isFlipped = !isFlipped;
  document.getElementById('fcCardInner').classList.toggle('flipped', isFlipped);
}

function swipeCard(result) {
  if (currentIndex >= currentDeck.length) return;
  const inner = document.getElementById('fcCardInner');
  const card = currentDeck[currentIndex];

  if (result === 'know') {
    known++;
    document.getElementById('knowCount').textContent = `✅ ${known}`;
    inner.classList.add('swipe-right');
  } else {
    dontKnow++;
    weakCards.push(card);
    document.getElementById('dontKnowCount').textContent = `❌ ${dontKnow}`;
    inner.classList.add('swipe-left');
  }

  setTimeout(() => {
    currentIndex++;
    if (currentIndex >= currentDeck.length) { showComplete(); return; }
    renderCard();
    updateProgress();
  }, 350);
}

function updateProgress() {
  const total = currentDeck.length;
  const pct = total > 0 ? Math.round((currentIndex / total) * 100) : 0;
  document.getElementById('fcProgressFill').style.width = `${pct}%`;
  document.getElementById('fcProgressLabel').textContent = `Card ${Math.min(currentIndex + 1, total)} of ${total}`;
}

function showComplete() {
  document.getElementById('fcCard').classList.add('hidden');
  document.getElementById('fcActions').classList.add('hidden');
  document.getElementById('fcComplete').classList.remove('hidden');
  saveFlashProgress(currentTopicKey, known, currentDeck.length);

  const accuracy = currentDeck.length > 0 ? Math.round((known / currentDeck.length) * 100) : 0;
  document.getElementById('fcCompleteStats').innerHTML =
    `✅ Known: <strong>${known}</strong><br>
     ❌ Don't Know: <strong>${dontKnow}</strong><br>
     📊 Score: <strong>${accuracy}%</strong><br>
     🔄 Review these ${dontKnow} cards again to improve!`;
}

function restartDeck() { startDeck(currentTopicKey); }

function reviewWeak() {
  if (!weakCards.length) { alert('No weak cards! 🎉 You know all of them!'); return; }
  currentDeck = [...weakCards].sort(() => Math.random() - 0.5);
  currentIndex = 0; isFlipped = false; known = 0; dontKnow = 0; weakCards = [];
  document.getElementById('fcActions').classList.remove('hidden');
  document.getElementById('fcComplete').classList.add('hidden');
  document.getElementById('fcCard').classList.remove('hidden');
  renderCard(); updateProgress();
}

function backToTopics() {
  document.getElementById('fcSession').classList.add('hidden');
  document.getElementById('topicPicker').classList.remove('hidden');
  renderTopicGrid();
}

// Touch/swipe support
let touchStartX = 0;
document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, {passive: true});
document.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 60 && !document.getElementById('fcSession').classList.contains('hidden')) {
    if (diff > 0) swipeCard('know');
    else swipeCard('dontknow');
  }
}, {passive: true});

renderTopicGrid();
