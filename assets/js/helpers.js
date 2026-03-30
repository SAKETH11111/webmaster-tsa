import { iconMarkup } from "./icons.js";

export function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function phoneHref(phone = "") {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "#";
}

export function toKebabCase(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function buildCategoryChip(category, extraClass = "") {
  return `
    <span class="chip ${extraClass}">
      <span class="chip__icon" aria-hidden="true">${iconMarkup(category.icon)}</span>
      <span>${escapeHtml(category.label)}</span>
    </span>
  `;
}

export function createMetaBadge(label) {
  return `<span class="meta-badge">${escapeHtml(label)}</span>`;
}

export function readParams() {
  return new URLSearchParams(window.location.search);
}

export function writeParams(updates) {
  const params = readParams();

  Object.entries(updates).forEach(([key, value]) => {
    if (value === "" || value === false || value == null) {
      params.delete(key);
      return;
    }

    params.set(key, String(value));
  });

  const next = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
  window.history.replaceState({}, "", next);
}

export function setButtonPressedState(buttons, activeValue) {
  buttons.forEach((button) => {
    const pressed = button.dataset.value === activeValue;
    button.setAttribute("aria-pressed", String(pressed));
    button.classList.toggle("is-active", pressed);
  });
}
