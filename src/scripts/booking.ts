import type { BookingMessages } from '../components/Booking.astro';
import { booking } from '../data/site';
import { emailUrl, fill, whatsappUrl } from './request';

const pad = (n: number) => String(n).padStart(2, '0');
const toValue = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** Local midnight. new Date('2027-01-05') would mean UTC and can shift the day. */
const fromValue = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};
const isOpen = (d: Date) => d.getDay() !== 0 && !booking.closed.includes(toValue(d).slice(5));
const windowsFor = (d: Date) =>
  d.getDay() === 6 ? booking.windows.saturday : booking.windows.weekday;

const form = document.querySelector<HTMLFormElement>('#book form')!;
const text: BookingMessages = JSON.parse(form.dataset.messages!);
const find = <T extends Element>(selector: string) => form.querySelector<T>(selector)!;
const service = find<HTMLSelectElement>('[name=service]');
const days = find<HTMLElement>('[data-days]');
const times = find<HTMLElement>('[data-times]');
const date = find<HTMLInputElement>('[name=date]');
const customer = find<HTMLInputElement>('[name=name]');
const status = find<HTMLElement>('#book-status');
const fallback = find<HTMLElement>('.fallback');

const tomorrow = new Date();
tomorrow.setHours(0, 0, 0, 0);
tomorrow.setDate(tomorrow.getDate() + 1);

const checked = (name: string) => find<HTMLInputElement>(`[name=${name}]:checked`).value;
const chosenDay = () => {
  const value = checked('day') === 'other' ? date.value : checked('day');
  return value ? fromValue(value) : null;
};
const format = (d: Date, options: Intl.DateTimeFormatOptions) => d.toLocaleDateString(text.locale, options);

function chip(name: string, value: string, label: string, isChecked: boolean): HTMLLabelElement {
  const element = document.createElement('label');
  element.className = 'chip';
  const input = Object.assign(document.createElement('input'), { type: 'radio', name, value });
  input.defaultChecked = isChecked;
  element.append(input, Object.assign(document.createElement('span'), { textContent: label }));
  return element;
}

function showDays() {
  const day = new Date(tomorrow);
  const chips: HTMLElement[] = [];
  while (chips.length < booking.daysShown) {
    if (isOpen(day)) {
      const label = `${format(day, { weekday: 'short' })}\n${format(day, { day: 'numeric', month: 'short' })}`;
      chips.push(chip('day', toValue(day), label, !chips.length));
    }
    day.setDate(day.getDate() + 1);
  }
  days.replaceChildren(...chips, chip('day', 'other', text.otherDay, false));
  date.min = toValue(tomorrow);
}

function showTimes() {
  const windows = windowsFor(chosenDay() ?? tomorrow);
  const shown = [...times.querySelectorAll('input')].map((input) => input.value);
  if (shown.join() === windows.join()) return;
  times.replaceChildren(...windows.map((window, i) => chip('time', window, window, !i)));
}

function showService() {
  find('p[data-details]').textContent = service.selectedOptions[0].dataset.details ?? '';
}

function say(message: string, field?: HTMLInputElement) {
  for (const input of [date, customer]) input.setAttribute('aria-invalid', String(input === field));
  status.textContent = message;
  fallback.hidden = true;
  field?.focus();
}

showDays();
showTimes();
showService();

form.addEventListener('change', () => {
  find<HTMLElement>('.date').hidden = checked('day') !== 'other';
  showTimes();
  showService();
  const day = chosenDay();
  say(day && !isOpen(day) ? text.closed : '');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const day = chosenDay();
  if (!day || day < tomorrow) return say(text.missingDay, date);
  if (!isOpen(day)) return say(text.closed, date);
  const name = customer.value.trim();
  if (!name) return say(text.missingName, customer);

  const option = service.selectedOptions[0];
  const values = {
    service: option.text,
    details: option.dataset.details ?? '',
    day: format(day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    time: checked('time'),
    name,
  };
  const lines = [fill(text.message, values)];
  if (find<HTMLInputElement>('[name=first]').checked) lines.push(text.messageFirstVisit);
  const message = lines.join('\n');

  const byEmail = (event.submitter as HTMLButtonElement | null)?.value === 'email';
  const link = document.createElement('a');
  link.href = byEmail ? emailUrl(fill(text.subject, values), message) : whatsappUrl(message);
  if (!byEmail) Object.assign(link, { target: '_blank', rel: 'noopener' });
  link.click();
  say(byEmail ? text.openedEmail : text.openedWhatsapp);
  fallback.hidden = false;
});

// "Book" buttons elsewhere on the page choose their service on the way to the form.
document.addEventListener('click', (event) => {
  const id = (event.target as Element).closest<HTMLElement>('[data-book]')?.dataset.book;
  if (!id) return;
  service.value = id;
  showService();
});
