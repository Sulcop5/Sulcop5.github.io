const tablist = document.querySelector<HTMLElement>('[role="tablist"]')!;
const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')!)!);
tablist.hidden = false;

function select(index: number) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => select(index));
  tab.addEventListener('keydown', event => {
    let next;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % tabs.length; break;
      case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    tabs[next].focus();
  });
});

const viewer = document.querySelector<HTMLDialogElement>('#viewer')!;
const frame = viewer.querySelector<HTMLElement>('.viewer-image')!;
const close = viewer.querySelector('button')!;
const label = viewer.querySelector<HTMLElement>('#viewer-label')!;
panels.forEach((panel, i) => {
  const link = panel.querySelector('a')!;
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = new Image(2560, 1516);
    image.alt = panel.querySelector('img')!.alt;
    image.src = link.href;
    frame.replaceChildren(image);
    label.textContent = tabs[i].textContent;
    frame.classList.remove('zoom');
    viewer.showModal();
  });
});
close.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
frame.addEventListener('click', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const x = event.offsetX / image.width;
  const y = event.offsetY / image.height;
  if (frame.classList.toggle('zoom')) {
    frame.scrollLeft = x * image.width - frame.clientWidth / 2;
    frame.scrollTop = y * image.height - frame.clientHeight / 2;
  }
});

const copy = document.querySelector<HTMLButtonElement>('#copy')!;
const status = copy.querySelector('span span')!;
const defaultLabel = status.textContent;
const hash = document.querySelector<HTMLElement>('.verify code')!;
copy.hidden = false;
let timer: number;
copy.addEventListener('click', async () => {
  window.clearTimeout(timer);
  try {
    await navigator.clipboard.writeText(hash.textContent!);
    status.textContent = copy.dataset.success!;
  } catch {
    window.getSelection()?.selectAllChildren(hash);
    status.textContent = copy.dataset.fallback!;
  }
  timer = window.setTimeout(() => { status.textContent = defaultLabel; }, 2400);
});
