const $ = selector => document.querySelector(selector);
const frame = $('iframe');
const fields = $('#fields');
const save = $('#save');
const search = $('#search');
const picker = $('#pick');
const inputs = new Map();
const groups = new Map();
const changed = new Set();
let saved, revision, saving = false;
let preview, values, active, pick = true;

function resize() {
  const box = $('.canvas');
  const preset = Number($('.sizes [aria-pressed=true]').dataset.size);
  const width = preset || box.clientWidth;
  const height = preset === 1440 ? 900 : preset === 390 ? 844 : box.clientHeight;
  const scale = Math.min(1, box.clientWidth / width, box.clientHeight / height);
  frame.style.width = width + 'px';
  frame.style.height = height + 'px';
  frame.style.setProperty('--scale', scale);
}
new ResizeObserver(resize).observe($('.canvas'));
for (const option of document.querySelectorAll('[data-size]')) {
  option.onclick = () => {
    $('.sizes [aria-pressed=true]').setAttribute('aria-pressed', 'false');
    option.setAttribute('aria-pressed', 'true');
    resize();
  };
}

function updateStatus(message) {
  const dirty = changed.size > 0;
  $('#status').classList.toggle('dirty', dirty);
  $('#status').textContent = saving ? '正在保存…' : dirty ? changed.size + ' 处未保存' : message || '已保存到本地';
  save.disabled = !dirty || saving;
}

function showField(key) {
  active = key;
  if (!preview) return;
  const element = preview.querySelector(`[data-copy="${key}"]`);
  preview.querySelector('[data-current]')?.removeAttribute('data-current');
  if (!element || element.closest('.skip-link')) return;
  const details = element.closest('details');
  if (details) details.open = true;
  const tab = element.closest('[role="tab"]');
  if (tab) tab.click();
  element.setAttribute('data-current', '');
  const rect = element.getBoundingClientRect();
  if (rect.top < 10 || rect.bottom > frame.contentWindow.innerHeight - 10) {
    element.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
}

function edit(key) {
  const input = inputs.get(key);
  const updated = input.value !== saved[key];
  if (updated) changed.add(key);
  else changed.delete(key);
  input.closest('.field').classList.toggle('changed', updated);
  input.closest('.field').querySelector('button').hidden = !updated;
  updateStatus();
  render(key);
}

function render(key) {
  const node = preview?.querySelector(`[data-copy="${key}"]`);
  if (!node) return;
  node.textContent = inputs.get(key).value.replaceAll('{版本}', values.版本).replaceAll('{大小}', values.大小);
}

function addField(key, value) {
  const [section, name] = key.split('.');
  if (!groups.has(section)) {
    const group = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = section;
    group.append(summary);
    group.open = !groups.size;
    fields.append(group);
    groups.set(section, group);
  }
  const item = document.createElement('div');
  item.className = 'field';
  const title = document.createElement('div');
  title.className = 'title';
  const label = document.createElement('label');
  const input = document.createElement('textarea');
  input.id = label.htmlFor = 'field-' + inputs.size;
  label.textContent = name;
  input.value = value;
  input.rows = Math.max(value.split('\n').length, Math.min(6, Math.ceil(value.length / 21)));
  input.onfocus = () => showField(key);
  input.oninput = () => edit(key);
  inputs.set(key, input);
  const reset = document.createElement('button');
  reset.textContent = '还原此项';
  reset.hidden = true;
  reset.onclick = () => {
    input.value = saved[key];
    edit(key);
    input.focus();
  };
  title.append(label, reset);
  item.append(title, input);
  if (/\{版本\}|\{大小\}/.test(value)) {
    const hint = document.createElement('small');
    hint.textContent = '可用 {版本}、{大小} 自动填入安装包信息。';
    item.append(hint);
  }
  groups.get(section).append(item);
}

function filter() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const [key, input] of inputs) {
    const matched = (key + input.value).toLowerCase().includes(query);
    input.closest('.field').hidden = !matched;
    if (matched) count++;
  }
  for (const group of groups.values()) {
    group.hidden = !group.querySelector('.field:not([hidden])');
    if (query) group.open = !group.hidden;
  }
  $('#empty').hidden = count > 0;
}
search.oninput = filter;
picker.onclick = () => {
  pick = !pick;
  picker.setAttribute('aria-pressed', String(pick));
  preview?.body.classList.toggle('picking', pick);
};

function shortcut(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault();
    save.click();
  }
}
window.addEventListener('keydown', shortcut);
window.addEventListener('beforeunload', event => {
  if (changed.size) {
    event.preventDefault();
    event.returnValue = true;
  }
});

frame.onload = () => {
  preview = frame.contentDocument;
  if (!preview?.body.dataset.variables) return;
  values = JSON.parse(preview.body.dataset.variables);
  const style = preview.createElement('style');
  style.textContent = `
    .picking [data-copy]:hover, .picking [data-current] {
      outline: 2px dashed #1660da; outline-offset: 3px; cursor: text;
      background: #3180ff12; border-radius: 3px;
    }`;
  preview.head.append(style);
  preview.body.classList.toggle('picking', pick);
  for (const key of changed) render(key);
  if (active) showField(active);
  preview.addEventListener('keydown', shortcut);
  preview.addEventListener('click', event => {
    if (!pick || !event.isTrusted) return;
    const owner = event.target.closest('button,a,summary');
    const target = event.target.closest('[data-copy]') || owner?.querySelector('[data-copy]');
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    const input = inputs.get(target.dataset.copy);
    search.value = '';
    filter();
    input.closest('details').open = true;
    input.focus({ preventScroll: true });
    input.scrollIntoView({ block: 'center' });
  }, true);
};

save.onclick = async () => {
  if (!changed.size || saving) return;
  saving = true;
  updateStatus();
  $('#error').textContent = '';
  try {
    const copy = Object.fromEntries([...inputs].map(([key, input]) => [key, input.value]));
    const response = await fetch('/edit/copy', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ copy, revision }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || '保存失败，请检查服务。');
    saved = result.copy;
    revision = result.revision;
    for (const key of inputs.keys()) edit(key);
  } catch (error) {
    $('#error').textContent = error.message;
  } finally {
    saving = false;
    updateStatus();
  }
};

try {
  const response = await fetch('/edit/copy');
  if (!response.ok) throw new Error('读取失败');
  const result = await response.json();
  saved = result.copy;
  revision = result.revision;
  for (const [key, value] of Object.entries(saved)) addField(key, value);
  frame.src = '/Mizore-Player/';
  updateStatus('本地文案');
} catch {
  $('#status').textContent = '加载失败';
  $('#error').textContent = '请确认本地调试服务已启动，再刷新页面。';
}
