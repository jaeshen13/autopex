import { ranges as vehicles, profiles } from './vehicle-guide.js?v=28';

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
  if (rows.some(row => row.rule === 'crvCap')) return 4;
  if (rows.some(supported)) return 0;
  if (rows.some(row => profiles[row.rule]?.[3])) return 1;
  return rows.every(row => row.rule === 'ev') ? 3 : 2;
}
function grouped(field, placeholder, values, lookup) {
  const groups = ['Malaysian oils · selected variants', 'International oils only', 'Autopex check needed', 'Electric vehicles', 'Oil cap check available'].map(label => {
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
  const matched = rows.filter(supported);
  const names = [...new Set(matched.map(v => profiles[v.rule][0]))];
  coverage.textContent = !make.value ? 'Local oil matches for selected Kia, Mazda, Perodua and Proton models.' :
    [ 'Malaysian range · ' + names.join(' or ') + '. Confirm your exact vehicle below.',
      'International range only. We have no confirmed Malaysian oil for this selection.',
      'No automatic match here. Choose your vehicle to send Autopex a prefilled request.',
      'Battery electric · No engine oil required.', 'Selected petrol CR-Vs have a local match after an oil cap check. Choose your exact version.' ][level(rows)];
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
  if (ids.length) {
    const card = [...oils].find(oil => oil.getAttribute('href') === 'product-' + ids[0] + '.html');
    primary.href = card.href;
    primary.querySelector('img').src = card.querySelector('img').src;
    primary.querySelector('span').textContent = 'View ' + title + ' →';
  }
  description.textContent = note;
  source.href = item.link;
  const details = result.querySelector('.formula-link');
  details.hidden = !international;
  if (international) details.href = international;
  else details.removeAttribute('href');
  result.querySelector('.availability').hidden = !international;
  source.textContent = needsCap || ids.length || international ? 'View oil specifications in the manual' : 'Manufacturer information';
  for (const oil of oils) {
    const rank = ids.findIndex(id => oil.getAttribute('href') === 'product-' + id + '.html');
    oil.hidden = rank < 0;
    oil.querySelector('.more').firstChild.textContent = rank === 0 ? 'View our pick ' : 'View alternative ';
  }
  statusLine.textContent = rule === 'crvCap' ? 'Oil cap check needed' : rule === 'crvC2' ? 'Match for ACEA C2 cap' : international ? 'International range only' : item.rule === 'ev' ? 'Electric vehicle' : ids.length === 1 ? 'Suitable alternative' : ids.length ? 'Our pick & alternative' : 'No confirmed match';
  help.hidden = item.rule === 'ev';
  enquiry();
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
