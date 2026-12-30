import { ranges as vehicles, profiles } from './vehicle-guide.js?v=20';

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
function updateFields(changed) {
  if (changed === make) options(model, 'Model', vehicles.filter(v => v.make === make.value).map(v => v.model).sort());
  const range = vehicles.filter(v => v.make === make.value && v.model === model.value);
  if (changed !== year) options(year, 'Year', range.flatMap(v => Array.from({length:v.to-v.from+1}, (_,i) => v.from+i)).sort((a,b) => b-a));
  options(engine, 'Select engine', range.filter(v => year.value >= v.from && year.value <= v.to).flatMap(v => v.engines));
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
finder.querySelector('.lookup-banner small').textContent = makes.length + ' makes · ' + modelCount + ' models';
options(make, 'Make', makes);
updateFields(make);
for (const field of [make,model,year]) field.addEventListener('change', () => updateFields(field));
engine.addEventListener('change', clearResult);
form.addEventListener('change', event => {
  remember(false);
  if (event.target === engine && engine.value) form.requestSubmit();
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
  const [title, note, ids = [], international] = profiles[item.rule] || profiles.review;
  const [car, heading, description, source] = result.children;
  car.textContent = year.value + ' ' + item.make + ' ' + item.model + ' · ' + engine.value;
  heading.textContent = title;
  description.textContent = note;
  source.href = item.link;
  const details = result.querySelector('.formula-link');
  details.hidden = !international;
  if (international) details.href = international;
  else details.removeAttribute('href');
  result.querySelector('.availability').hidden = !international;
  source.textContent = ids.length || international ? 'View oil specifications in the manual' : 'Manufacturer information';
  for (const oil of oils) {
    const rank = ids.findIndex(id => oil.getAttribute('href') === 'product-' + id + '.html');
    oil.hidden = rank < 0;
    oil.querySelector('.more').firstChild.textContent = rank === 0 ? 'View our pick ' : 'View alternative ';
  }
  statusLine.textContent = international ? 'International range only' : item.rule === 'ev' ? 'Electric vehicle' : ids.length === 1 ? 'Suitable alternative' : ids.length ? 'Our pick & alternative' : 'No confirmed match';
  help.hidden = item.rule === 'ev';
  enquiry();
  if (international) help.href = whatsapp + '?text=' + encodeURIComponent('Hi Autopex, the finder shows ' + title + ' outside your Malaysian range for my ' + car.textContent + '. Can you advise on local options?');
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

const quick = document.querySelector('.quick-oil');
if (quick) {
  const pick = quick.querySelector('select');
  options(pick, 'Select car make', makes);
  quick.querySelector('b').textContent = modelCount + ' models';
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
