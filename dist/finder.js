import { ranges, profiles } from './vehicle-guide.js';

// Coverage is limited to these engine and model-year ranges. Never infer a fit from displacement.
const vehicles = [
  ...ranges,
  {"make":"Perodua","model":"Myvi","from":2005,"to":2010,"engines":["1.0 EJ-VE","1.3 K3-VE"],"rule":"myvi","link":"https://eownersmanual.perodua.com.my/engine/uploads/3af544e337291dec192dfbf670183f19.pdf#page=173"},
  {"make":"Perodua","model":"Alza","from":2010,"to":2021,"engines":["1.5 3SZ-VE"],"rule":"plan","link":"https://www.perodua.com.my/after-sales/fleksi-bijak"},
  {"make":"Perodua","model":"Axia","from":2015,"to":2022,"engines":["1.0 petrol"],"rule":"plan","link":"https://www.perodua.com.my/after-sales/fleksi-bijak"},
  {"make":"Perodua","model":"Bezza","from":2017,"to":2022,"engines":["1.0 petrol","1.3 petrol"],"rule":"plan","link":"https://www.perodua.com.my/after-sales/fleksi-bijak"},
  {"make":"Perodua","model":"Myvi","from":2012,"to":2022,"engines":["1.3 petrol","1.5 petrol"],"rule":"plan","link":"https://www.perodua.com.my/after-sales/fleksi-bijak"},
  {"make":"Perodua","model":"Aruz","from":2019,"to":2022,"engines":["1.5 petrol"],"rule":"plan","link":"https://www.perodua.com.my/after-sales/fleksi-bijak"},
  {"make":"Proton","model":"Saga","from":2023,"to":2025,"engines":["1.3 VVT"],"rule":"chart","link":"https://cms-assets.proton.com/proton-cms-blob/media/3odczts3/saga_owners_manual_feb2023.pdf#page=146"},
  {"make":"Proton","model":"Saga","from":2026,"to":2026,"engines":["1.5 i-GT"],"rule":"gf","link":"https://cms-assets.proton.com/proton-cms-blob/media/bhfa0kk2/all-new-saga-owner-manual.pdf#page=157"},
  {"make":"Proton","model":"Iriz","from":2022,"to":2025,"engines":["1.3 VVT","1.6 VVT"],"rule":"chart","link":"https://cms-assets.proton.com/proton-cms-blob/media/3ypjx0wi/iriz-mc2_iriz_owners_manual_jan2024_compressed.pdf#page=166"},
  {"make":"Proton","model":"Persona","from":2022,"to":2025,"engines":["1.6 VVT"],"rule":"chart","link":"https://cms-assets.proton.com/proton-cms-blob/media/jm5agk40/persona-mc2_persona_owners_manual_jan2024_compressed.pdf#page=162"},
  {"make":"Proton","model":"X50","from":2020,"to":2024,"engines":["1.5T MPI","1.5 TGDi"],"rule":"gf","link":"https://cms-assets.proton.com/proton-cms-blob/media/hqrpllb5/2020_x50_owners_manual.pdf#page=227"},
  {"make":"Proton","model":"X50","from":2025,"to":2026,"engines":["1.5 i-GT turbo"],"rule":"gf","link":"https://cms-assets.proton.com/proton-cms-blob/media/2tig05fw/all-new-proton-x50-owners-manual.pdf#page=191"},
  {"make":"Proton","model":"X70","from":2025,"to":2025,"engines":["1.5 TGDi"],"rule":"gf","link":"https://cms-assets.proton.com/proton-cms-blob/media/otwpdi5s/x70-mc2-owners-manual-aug2024_compressed.pdf#page=203"},
  {"make":"Honda","model":"City","from":2022,"to":2024,"engines":["1.5 i-VTEC petrol"],"rule":"city","link":"https://www.honda.com.my/manuals/CITY%202022-Current.pdf#page=365"},
  {"make":"Honda","model":"HR-V","from":2022,"to":2025,"engines":["1.5 e:HEV hybrid"],"rule":"hybrid","link":"https://www.honda.com.my/manuals/HRV%20Hybrid%202022-Current.pdf#page=600"},
  {"make":"Mazda","model":"2","from":2022,"to":2023,"engines":["1.5 Skyactiv-G"],"rule":"petrol","link":"https://owners-manual.mazda.com/gen/en/mazda2/mazda2_8kr9ee21j.pdf#page=661"},
  {"make":"Mazda","model":"3","from":2023,"to":2025,"engines":["1.5 Skyactiv-G","2.0 Skyactiv-G"],"rule":"petrol","link":"https://owners-manual.mazda.com/gen/en/mazda3/mazda3_8lr5ee23d.pdf#page=551"},
  {"make":"Mazda","model":"6","from":2018,"to":2019,"engines":["2.2 Skyactiv-D diesel"],"rule":"diesel","link":"https://owners-manual.mazda.com/gen/en/mazda6/mazda6_8gk3ee18c/contents/10020101.html"},
  {"make":"Mazda","model":"CX-30","from":2020,"to":2023,"engines":["2.0 Skyactiv-G"],"rule":"petrol","link":"https://owners-manual.mazda.com/gen/en/cx-30/cx-30_8hq1ee19i.pdf#page=474"},
  {"make":"Mazda","model":"CX-5","from":2020,"to":2024,"engines":["2.0 Skyactiv-G","2.5 Skyactiv-G (non-turbo)"],"rule":"petrol","link":"https://owners-manual.mazda.com/gen/en/cx-5/cx-5_8hy2ee19l/contents/10020103.html"},
  {"make":"Mazda","model":"CX-5","from":2020,"to":2024,"engines":["2.2 Skyactiv-D diesel"],"rule":"diesel","link":"https://owners-manual.mazda.com/gen/en/cx-5/cx-5_8hy2ee19l/contents/10020103.html"},
  {"make":"Toyota","model":"Corolla Cross","from":2021,"to":2025,"engines":["1.8 petrol (non-hybrid)"],"rule":"toyota","link":"https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/periodic-maintenance/january-2026/corolla-cross-january-2026.pdf#page=1"},
  {"make":"Toyota","model":"Vios","from":2019,"to":2022,"engines":["1.5 E / G / J auto"],"rule":"toyota","link":"https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/periodic-maintenance/january-2026/vios-january-2026.pdf#page=7"},
  {"make":"Toyota","model":"Yaris","from":2019,"to":2022,"engines":["1.5 E / G / J auto"],"rule":"toyota","link":"https://www.toyota.com.my/content/dam/malaysia/price-list-maintenance-packages/periodic-maintenance/january-2026/vios-january-2026.pdf#page=7"}
];
const guide = {
  petrol: ['5W-30 · API SL or higher', 'For this Skyactiv-G engine, compare these 5W-30 oils with the petrol specification in your manual. Both list API SP. Check the label on your can.', [2,21]],
  diesel: ['5W-30 · ACEA C3', 'Mazda lists ACEA C3 for this Skyactiv-D diesel. Both oils below list C3 at 5W-30. Check that your handbook specifies this grade.', [2,21]],
  myvi: ['5W-30 · API SG or higher', 'The handbook includes 5W-30 in its temperature chart. Both oils below exceed the minimum API category. Check the temperature range for your car.', [2,21]],
  gf: ['5W-30 · API SP · ILSAC GF-6A', 'Proton lists all three requirements for this 5W-30 option. Our current 5W-30 listings do not confirm GF-6A, so we can’t recommend a match. Ask us to check your handbook and the latest pack.', []],
  hybrid: ['0W-20 · API SM or higher, or ACEA A5/B5', 'Honda specifies 0W-20 for this hybrid. Our current Malaysian range does not include that grade. Do not substitute a thicker oil based on engine size.', []],
  city: ['Check the fuel economy specification', 'Honda lists 0W-16, 0W-20 and 5W-30 for petrol models. A 5W-30 label alone does not confirm the fuel economy requirements. Send us your handbook page to check the exact oil.', []],
};

const finder = document.querySelector('.lookup');
const form = finder.querySelector('form');
const [make, model, year, engine] = form.querySelectorAll('select');
const modes = finder.querySelectorAll('.lookup-modes button');
const result = document.querySelector('#car-result');
const group = document.querySelector('.grade-options');
const grades = group.querySelectorAll('button');
const oils = document.querySelectorAll('.oil-matches .oil');
const help = document.querySelector('.oil-help');
const whatsapp = help.href;
const statusLine = document.querySelector('.grade-status');
const hint = document.querySelector('.grade-hint');
const check = document.querySelector('.spec-check');
const criteria = document.querySelector('#criteria');
const spec = document.querySelector('#oil-spec');
const feedback = document.querySelector('#oil-feedback');
const references = document.querySelector('#oil-bulletin');
const other = document.querySelector('#car-other');

function options(field, label, list) {
  field.replaceChildren(new Option(label, ''));
  for (const value of new Set(list)) field.add(new Option(value, value));
  field.disabled = !list.length;
}
function updateFields(changed) {
  if (changed === make) options(model, 'Model', vehicles.filter(v => v.make === make.value).map(v => v.model).sort());
  const range = vehicles.filter(v => v.make === make.value && v.model === model.value);
  if (changed !== year) options(year, 'Year', range.flatMap(v => Array.from({length:v.to-v.from+1}, (_,i) => v.from+i)).sort((a,b) => b-a));
  options(engine, 'Select engine', range.filter(v => year.value >= v.from && year.value <= v.to).flatMap(v => v.engines));
  clearResult();
}
function enquiry() {
  const car = [year.value, make.value, model.value, engine.value, spec.value].filter(Boolean).join(' ');
  help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, could you check the correct engine oil for my ' + (car || 'car') + '? ' + (engine.value ? 'I can send my handbook page.' : 'Vehicle details: '));
  other.href = help.href;
}
function remember(car) {
  const url = new URL(location.href);
  if (car) {
    url.searchParams.set('vehicle', JSON.stringify([make.value,model.value,year.value,engine.value]));
    url.searchParams.delete('grade');
    url.hash = 'products';
  } else if (url.searchParams.has('vehicle')) url.searchParams.delete('vehicle');
  else return;
  history.replaceState(null, '', url);
}
function clearResult() {
  result.hidden = true;
  spec.value = '';
  spec.onchange = null;
  check.hidden = true;
  for (const oil of oils) oil.hidden = true;
  statusLine.textContent = 'Need help choosing?';
  enquiry();
}
function showMode(byGrade, grade = '') {
  modes[0].setAttribute('aria-pressed', String(!byGrade));
  modes[1].setAttribute('aria-pressed', String(byGrade));
  group.hidden = hint.hidden = !byGrade;
  form.hidden = byGrade;
  clearResult();
  if (!byGrade) return;
  for (const button of grades) button.setAttribute('aria-pressed', String(button.dataset.grade === grade));
  let count = 0;
  for (const oil of oils) {
    oil.hidden = Boolean(grade) && oil.dataset.grade !== grade;
    if (!oil.hidden) count++;
  }
  check.hidden = count !== 1;
  statusLine.textContent = count + (count === 1 ? ' engine oil' : ' engine oils') + (grade ? ' · ' + grade : '');
  help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, could you check ' + (grade || 'the right grade') + ' for my vehicle? Make, model, year and engine: ');
}
function switchMode(byGrade, grade) {
  remember(false);
  showMode(byGrade, grade);
  const url = new URL(location.href);
  if (grade) url.searchParams.set('grade', grade);
  else url.searchParams.delete('grade');
  url.hash = 'products';
  history.replaceState(null, '', url);
}
const makes = [...new Set(vehicles.map(v => v.make))].sort();
const modelCount = new Set(vehicles.map(v => v.make + '/' + v.model)).size;
finder.querySelector('.lookup-banner small').textContent = makes.length + ' makes · ' + modelCount + ' models';
options(make, 'Make', makes);
updateFields(make);
for (const field of [make,model,year]) field.addEventListener('change', () => updateFields(field));
engine.addEventListener('change', clearResult);
form.addEventListener('change', () => remember(false));
form.addEventListener('reset', event => {
  event.preventDefault();
  remember(false);
  make.value = '';
  updateFields(make);
  make.focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const item = vehicles.find(v => v.make === make.value && v.model === model.value &&
    year.value >= v.from && year.value <= v.to && v.engines.includes(engine.value));
  if (!item) return clearResult();
  remember(true);
  const [title, note, choices = [], bulletin, automatic = []] = profiles[item.rule] || [];
  const legacy = guide[item.rule];
  const [car, heading, description, source] = result.children;
  car.textContent = year.value + ' ' + item.make + ' ' + item.model + ' · ' + engine.value;
  heading.textContent = title || legacy[0];
  description.textContent = note || legacy[1];
  source.href = item.link;
  source.textContent = item.rule === 'ev' ? 'View EV information' :
    ['plan','toyota','ford','cherySP','cheryC5'].includes(item.rule) ? 'View service information' :
    item.make === 'Volkswagen' ? 'Volkswagen Malaysia oil service' :
    item.make === 'Isuzu' || item.make === 'Mitsubishi' ? 'View maintenance schedule' :
    'View manufacturer guide';
  references.hidden = !bulletin;
  if (bulletin) references.href = bulletin;
  criteria.hidden = !choices.length;
  options(spec, 'Choose the exact specification', choices.length ? [...choices.map(c => c[0]),'Other / not sure'] : []);
  function display() {
    const selected = choices.find(c => c[0] === spec.value);
    const ids = choices.length ? (selected?.[1] || []) : (legacy?.[2] || automatic);
    for (const oil of oils) oil.hidden = !ids.some(id => oil.getAttribute('href') === 'product-' + id + '.html');
    const pending = choices.length && !spec.value;
    statusLine.textContent = item.rule === 'ev' ? 'Electric vehicle' : pending ? 'Check handbook first' :
      ids.length ? 'Compare listed oils' : 'No confirmed match';
    feedback.textContent = pending ? 'Choose only a full oil-change specification allowed in Malaysia. Leave it blank if unsure.' :
      ids.length ? 'These products list the selected specification. Confirm the exact can and any required manufacturer approval before use.' :
      'We can’t confirm a matching oil. Ask Autopex to check your handbook page.';
    enquiry();
  }
  spec.onchange = display;
  display();
  result.hidden = false;
  result.focus({preventScroll:true});
  result.scrollIntoView({block:'start'});
});
modes.forEach((button,i) => button.addEventListener('click', () => switchMode(i === 1)));
for (const button of grades) button.addEventListener('click', () => switchMode(true,button.dataset.grade));
const initial = [...grades].find(button => button.dataset.grade === new URL(location.href).searchParams.get('grade'));
showMode(Boolean(initial),initial?.dataset.grade);
finder.hidden = false;
const saved = new URL(location.href).searchParams.get('vehicle');
if (saved && !initial) {
  let values;
  try { values = JSON.parse(saved); } catch { values = null; }
  if (Array.isArray(values) && values.length === 4 && values.every(v => typeof v === 'string')) {
    [make,model,year,engine].forEach((field,i) => {
      field.value = values[i];
      if (field !== engine) updateFields(field);
    });
    if (engine.value && location.hash === '#products') form.requestSubmit();
    else { make.value = ''; updateFields(make); }
  }
}
