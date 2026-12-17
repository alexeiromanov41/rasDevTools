/* script.js */

/**
 * ИНСТРУМЕНТЫ РАЗРАБОТЧИКА
 *
 * Чтобы добавить новую карточку — добавьте объект в массив TOOLS.
 *
 * Поля объекта:
 *   id    — уникальный идентификатор (строка, необязательно)
 *   title — заголовок карточки (обязательно)
 *   desc  — короткое описание (необязательно)
 *   tag   — метка вверху карточки, например «STM32» (необязательно)
 *   icon  — символ для заглушки, если картинки нет (по умолчанию — первая буква title)
 *   image — путь к картинке, например 'images/pwm.png' (необязательно)
 *   link  — куда ведёт кнопка «Перейти» (обязательно)
 */

const TOOLS = [
  {
    id: 'stm32-pwm',
    title: 'STM32: таймеры и ШИМ',
    desc: 'Калькулятор ARR, PSC, CCR. 16/32-битные таймеры F1 и F4, режимы работы, предзагрузка регистров.',
    tag: 'STM32',
    icon: '⚡',
    link: 'stm32-pwm.html'
  },
  {
    id: 'laser-pwm',
    title: 'Лазер и ШИМ',
    desc: 'Рабочий цикл лазерного источника. Расчёт средней мощности и длительности импульса.',
    tag: 'Лазер',
    icon: '☀',
    link: 'laser-pwm.html'
  },
  {
    id: 'timing',
    title: 'Тайминги',
    desc: 'Быстрый расчёт задержек, частот и периодов для микроконтроллеров.',
    tag: 'Утилита',
    icon: '⏱',
    link: '#'
  },
  {
    id: 'resistor',
    title: 'Резистивный делитель',
    desc: 'Подбор двух резисторов под нужное выходное напряжение.',
    tag: 'Электроника',
    icon: 'Ω',
    link: '#'
  }
];

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderTools() {
  const grid = document.getElementById('toolsGrid');
  if (!grid) return;

  grid.innerHTML = '';

  TOOLS.forEach((tool, i) => {
    const card = document.createElement('article');
    card.className = 'tool-card';
    card.style.animationDelay = (i * 60) + 'ms';

    const hasImage = Boolean(tool.image);
    const iconSymbol = tool.icon || (tool.title ? tool.title.charAt(0).toUpperCase() : '?');

    const imageHTML = hasImage
      ? `<img src="${escapeHTML(tool.image)}" alt="${escapeHTML(tool.title)}" loading="lazy">`
      : `<span class="placeholder-icon" aria-hidden="true">${escapeHTML(iconSymbol)}</span>`;

    const tagHTML = tool.tag
      ? `<div class="tool-tag">${escapeHTML(tool.tag)}</div>`
      : '';

    const descHTML = tool.desc
      ? `<p class="tool-desc">${escapeHTML(tool.desc)}</p>`
      : '';

    card.innerHTML = `
      <div class="tool-image ${hasImage ? '' : 'placeholder'}">
        ${imageHTML}
      </div>
      <div class="tool-body">
        ${tagHTML}
        <h3 class="tool-title">${escapeHTML(tool.title)}</h3>
        ${descHTML}
        <a class="tool-btn" href="${escapeHTML(tool.link || '#')}">
          <span>Перейти</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    `;

    grid.appendChild(card);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderTools);
} else {
  renderTools();
}