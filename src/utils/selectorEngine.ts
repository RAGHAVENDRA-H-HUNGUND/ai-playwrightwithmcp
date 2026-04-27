export function getSelector(el: any): string {
  // Priority-based selector strategy

  if (el.id) return `#${el.id}`;

  if (el.name) return `${el.tag.toLowerCase()}[name="${el.name}"]`;

  if (el.placeholder) return `${el.tag.toLowerCase()}[placeholder="${el.placeholder}"]`;

  if (el.text && el.tag === 'BUTTON')
    return `button:has-text("${el.text}")`;

  // fallback
  return el.tag.toLowerCase();
}