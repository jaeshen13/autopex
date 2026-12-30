import { ranges as vehicles, profiles } from './vehicle-guide.js?v=31';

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
const other = document.querySelector('#car-other');

function options(field, label, list) {
  field.replaceChildren(new Option(label, ''));
  for (const value of new Set(list)) field.add(new Option(value, value));
  field.disabled = !list.length;
}
const supported = row => profiles[row.rule]?.[2]?.length > 0;
const localModels = new Set(vehicles.filter(supported).map(row => row.make + '/' + row.model));
const coverage = document.querySelector('#fit-coverage');
const cap = document.querySelector('#cap-mark');
cap.addEventListener('change', () => form.requestSubmit());
function level(rows) {
  if (rows.length && rows.every(row => row.rule === 'hondaService' || row.rule === 'honda' && row.engines.every(e => e.includes('e:HEV')))) return 5;
  if (rows.some(row => row.rule === 'crvCap')) return 4;
  if (rows.some(supported)) return 0;
  if (rows.some(row => profiles[row.rule]?.[3])) return 1;
  return rows.every(row => row.rule === 'ev') ? 3 : 2;
}
function grouped(field, placeholder, values, lookup) {
  const groups = ['Malaysian oils · selected variants', 'International oils only', 'Autopex fit check', 'Electric vehicles', 'Oil cap check available', '0W-20 · Grade guidance'].map(label => {
    const group = document.createElement('optgroup');
    group.label = label;
    return group;
  });
  field.replaceChildren(new Option(placeholder, ''));
  for (const value of new Set(values)) groups[level(lookup(value))].append(new Option(value, value));
  for (const group of groups) if (group.children.length) field.append(group);
  field.disabled = !values.length;
}
function updateFields(changed) {
  const brand = vehicles.filter(v => v.make === make.value);
  if (changed === make) grouped(model, 'Model', brand.map(v => v.model).sort(), value => brand.filter(v => v.model === value));
  const range = brand.filter(v => v.model === model.value);
  if (changed !== year) grouped(year, 'Year', range.flatMap(v => Array.from({length:v.to-v.from+1}, (_,i) => v.from+i)).sort((a,b) => b-a), value => range.filter(v => value >= v.from && value <= v.to));
  const variants = range.filter(v => year.value >= v.from && year.value <= v.to);
  grouped(engine, 'Select engine', variants.flatMap(v => v.engines), value => variants.filter(v => v.engines.includes(value)));
  const rows = year.value ? variants : model.value ? range : brand;


  coverage.textContent = !make.value ? 'Choose your vehicle for one oil recommendation where a Malaysian match is verified.' :
    [ 'Choose your year and engine to see the recommended Malaysian oil.',
      'International range only. We have no confirmed Malaysian oil for this selection.',
      'Choose your exact vehicle to see oil requirements and available guidance.',
      'Battery electric · No engine oil required.', 'Selected petrol CR-Vs have a local match after an oil cap check. Choose your exact version.', 'Honda specifies 0W-20 for this selection. This grade is outside our local range.' ][level(rows)];
  clearResult();
}
function enquiry() {
  const car = [year.value, make.value, model.value, engine.value].filter(Boolean).join(' ');
  help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, could you check the correct engine oil for my ' + (car || 'car') + '?');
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
  cap.value = "";
  cap.parentElement.hidden = true;
  result.hidden = true;
  help.hidden = false;
  for (const oil of oils) oil.querySelector('.more').firstChild.textContent = 'View details ';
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
  if (!byGrade) {
    if (engine.value) form.requestSubmit();
    return;
  }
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
finder.querySelector('.lookup-banner small').textContent = localModels.size + ' models with local matches · ' + modelCount + ' listed';
grouped(make, 'Make', makes, value => vehicles.filter(v => v.make === value));
updateFields(make);
for (const field of [make,model,year]) field.addEventListener('change', () => updateFields(field));
engine.addEventListener('change', clearResult);
form.addEventListener('change', event => {
  remember(false);
  if (event.target === year && engine.options.length === 2) engine.selectedIndex = 1;
  if ((event.target === engine || event.target === year) && engine.value) form.requestSubmit();
});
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
  const needsCap = item.rule === 'crvCap';
  cap.parentElement.hidden = !needsCap;
  const rule = !needsCap || !cap.value ? item.rule : cap.value === 'c2' ? 'crvC2' : 'crvUnknown';
  const [title, note, ids = [], international] = profiles[rule] || profiles.review;
  const [car, heading, description, source] = result.children;
  car.textContent = year.value + ' ' + item.make + ' ' + item.model + ' · ' + engine.value;

  heading.textContent = ids.length ? 'XADO ' + title : title;
  coverage.textContent = ids.length ? 'Malaysian range · ' + title : international ? 'International range only' : title;

  const primary = result.querySelector('#fit-product');
  primary.hidden = !ids.length;
  if (!ids.length) {
    primary.removeAttribute('href');
    primary.querySelector('img').removeAttribute('src');
    primary.querySelector('img').alt = '';
    primary.querySelector('span').textContent = '';
  }
  if (ids.length) {
    const card = [...oils].find(oil => oil.getAttribute('href') === 'product-' + ids[0] + '.html');
    primary.href = card.href;
    primary.querySelector('img').src = card.querySelector('img').src;
    primary.querySelector('img').alt = title;
    primary.querySelector('span').textContent = 'View ' + title + ' →';
  }
  description.textContent = note;
  if (rule === 'honda' && engine.value.includes('e:HEV')) {
    heading.textContent = 'SAE 0W-20 · Honda hybrid';
    coverage.textContent = '0W-20 · Outside our Malaysian range';
    description.textContent = 'Honda lists 0W-20 for this hybrid. The required oil standard depends on the version. Our local 5W-30 and 5W-40 oils are different grades.';
  }
  const pending = !ids.length && !international && !needsCap && rule !== 'ev' && rule !== 'hondaService' && rule !== 'honda';
  if (pending && ['review','vin','approval','equipment'].includes(rule)) {
    heading.textContent = 'Let Autopex check your ' + item.model;
    description.textContent = 'We haven’t verified a Malaysian oil for this engine. Tap Ask Autopex to send your vehicle details. Our team can check the fit and recommend one oil.';
    coverage.textContent = 'Autopex fit check';
  }
  source.href = item.link;
  source.hidden = pending;
  const details = result.querySelector('.formula-link');
  details.hidden = !international;
  const photo = details.querySelector('img');
  if (international) {
    details.href = international;
    photo.src = rule === 'protonSP' || rule === 'hondaSP' ? 'red-boost-sp-5w30.jpg' : 'black-sp-0w20.webp';
    photo.alt = title;
    details.querySelector('strong').textContent = title.replace('W-', 'W‑');
  } else {
    details.removeAttribute('href');
    photo.removeAttribute('src');
    photo.alt = '';
    details.querySelector('strong').textContent = '';
  }
  source.textContent = rule === 'cherySP' ? 'Chery Malaysia service schedule' : rule === 'hondaService' ? 'Honda Malaysia service schedule' : needsCap || ids.length || international ? 'View oil specifications in the manual' : 'Manufacturer information';
  for (const oil of oils) oil.hidden = true;
  statusLine.textContent = rule === 'hondaService' || (rule === 'honda' && engine.value.includes('e:HEV')) ? '0W-20 · Outside our range' : rule === 'crvCap' ? 'Oil cap check needed' : rule === 'crvC2' ? 'Match for ACEA C2 cap' : international ? 'International range only' : item.rule === 'ev' ? 'Electric vehicle' : ids.length ? 'Malaysian range' : 'Ask for a vehicle check';
  help.hidden = item.rule === 'ev';
  enquiry();
  if (pending) help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, please recommend one Malaysian XADO oil for my ' + car.textContent + ' and explain why it fits. Please let me know if you need more details.');
  if (ids.length) help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, can I get a price for ' + title + ' for my ' + car.textContent + (rule === 'crvC2' ? ' with original ACEA C2 cap and GPF' : '') + '?');
  if (international) help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, the finder shows ' + title + ' outside your Malaysian range for my ' + car.textContent + '. Can you advise on local options?');
  result.hidden = false;
  if (document.activeElement !== cap) result.focus({preventScroll:true});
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

const quick = document.querySelector('.quick-oil');
if (quick) {
  const pick = quick.querySelector('select');
  grouped(pick, 'Select car make', makes, value => vehicles.filter(v => v.make === value));
  quick.querySelector('b').textContent = localModels.size + ' models';
  quick.hidden = false;
  pick.addEventListener('change', () => {
    if (!pick.value) return;
    make.value = pick.value;
    pick.value = '';
    updateFields(make);
    switchMode(false);
    form.scrollIntoView({block:'start'});
    model.focus({preventScroll:true});
  });
}
