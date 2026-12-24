type Child = Node | string;

export function el<Tag extends keyof HTMLElementTagNameMap>(tag: Tag, className = '', ...children: Child[]): HTMLElementTagNameMap[Tag] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

export function button(label: string, className: string, onClick: () => void) {
  const node = el('button', className, label);
  node.type = 'button';
  node.addEventListener('click', onClick);
  return node;
}

export function shuffle<Item>(items: Item[]): Item[] {
  return items
    .map((item) => ({ item, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ item }) => item);
}

/** Answer buttons in the look of the lesson quiz. The first label is the right one. Calls back once, with the result. */
export function choices(labels: string[], onAnswer: (right: boolean) => void) {
  const list = el('div', 'check-choices');
  const buttons = shuffle(labels.map((_, index) => index)).map((index, position) => {
    const marker = el('span', 'choice-marker');
    const key = el('kbd', 'choice-key', String(position + 1));
    key.setAttribute('aria-hidden', 'true');
    const choice = el('button', 'check-choice', key, el('span', '', labels[index]), marker);
    choice.type = 'button';
    choice.dataset.key = String(position + 1);
    choice.addEventListener('click', () => {
      const right = index === 0;
      for (const item of buttons) {
        item.choice.disabled = true;
        if (item.index === 0) {
          item.choice.dataset.result = 'right';
          item.marker.textContent = right ? 'Your answer' : 'Correct';
        } else if (item.choice === choice) {
          item.choice.dataset.result = 'miss';
          item.marker.textContent = 'Your answer';
        }
      }
      onAnswer(right);
    });
    return { choice, marker, index };
  });
  list.append(...buttons.map(({ choice }) => choice));
  return list;
}
