import { CITY_OPTIONS, STARTER_DATA_NOTE } from "../data/site.js";
import { STARTER_RESOURCES } from "../data/resources.js";
import { CATEGORY_TAXONOMY, getCategoryByLabel } from "../data/taxonomy.js";
import {
  buildCategoryChip,
  createMetaBadge,
  escapeHtml,
  phoneHref,
  readParams,
  setButtonPressedState,
  writeParams,
} from "./helpers.js";

const state = {
  q: "",
  category: "",
  city: "",
  crisisOnly: false,
  sort: "default",
  view: "split",
  resource: "",
};

function syncStateFromUrl() {
  const params = readParams();

  state.q = params.get("q") || "";
  state.category = params.get("category") || "";
  state.city = params.get("city") || "";
  state.crisisOnly = params.get("crisis") === "true";
  state.sort = params.get("sort") || "default";
  state.view = params.get("view") || "split";
  state.resource = params.get("resource") || "";
}

function populateControls() {
  const categorySelect = document.querySelector("#directory-category");
  const citySelect = document.querySelector("#directory-city");
  const chipRow = document.querySelector("[data-category-chip-row]");

  if (categorySelect) {
    categorySelect.innerHTML = `
      <option value="">All categories</option>
      ${CATEGORY_TAXONOMY.map(
        (category) => `<option value="${escapeHtml(category.label)}">${escapeHtml(category.label)}</option>`,
      ).join("")}
    `;
  }

  if (citySelect) {
    citySelect.innerHTML = `
      <option value="">All cities and service areas</option>
      ${CITY_OPTIONS.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join("")}
    `;
  }

  if (chipRow) {
    chipRow.innerHTML = CATEGORY_TAXONOMY.filter((category) => category.showOnHome)
      .map(
        (category) => `
          <button
            class="chip chip-button"
            type="button"
            data-category-chip
            data-value="${escapeHtml(category.label)}"
            aria-pressed="false"
          >
            <span class="chip__icon" aria-hidden="true">${buildCategoryChip(category, "chip--icon-only")}</span>
            <span>${escapeHtml(category.label)}</span>
          </button>
        `,
      )
      .join("");
  }
}

function syncControls() {
  const form = document.querySelector("[data-directory-form]");
  const crisisCheckbox = document.querySelector("#directory-crisis");
  const viewButtons = document.querySelectorAll("[data-view-toggle]");
  const categoryButtons = document.querySelectorAll("[data-category-chip]");

  if (!form) {
    return;
  }

  form.elements.q.value = state.q;
  form.elements.category.value = state.category;
  form.elements.city.value = state.city;
  form.elements.sort.value = state.sort;

  if (crisisCheckbox) {
    crisisCheckbox.checked = state.crisisOnly;
  }

  setButtonPressedState(viewButtons, state.view);
  setButtonPressedState(categoryButtons, state.category);
}

function matchesResource(resource) {
  const query = state.q.trim().toLowerCase();
  const searchHaystack = [
    resource.name,
    resource.summary,
    resource.city,
    resource.primaryCategory,
    ...(resource.serviceArea || []),
    ...(resource.services || []),
    ...(resource.languages || []),
    ...(resource.secondaryCategories || []),
  ]
    .join(" ")
    .toLowerCase();

  const matchesQuery = !query || searchHaystack.includes(query);
  const matchesCategory = !state.category || resource.primaryCategory === state.category;
  const matchesCity =
    !state.city || resource.city === state.city || resource.serviceArea.includes(state.city);
  const matchesCrisis = !state.crisisOnly || resource.crisis;

  return matchesQuery && matchesCategory && matchesCity && matchesCrisis;
}

function sortResources(resources) {
  if (state.sort === "alphabetical") {
    return resources.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (state.sort === "city") {
    return resources.sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
  }

  if (state.q.trim()) {
    return resources.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }

  return resources.sort((a, b) => a.name.localeCompare(b.name));
}

function renderResults(resources) {
  const results = document.querySelector("[data-results]");
  const countNode = document.querySelector("[data-results-count]");
  const liveNode = document.querySelector("[data-results-live]");
  const emptyState = document.querySelector("[data-empty-state]");
  const listShell = document.querySelector("[data-results-shell]");

  if (!results || !countNode || !liveNode || !emptyState || !listShell) {
    return;
  }

  const markup = resources
    .map((resource) => {
      const category = getCategoryByLabel(resource.primaryCategory);
      const badges = [];

      if (resource.crisis) badges.push(createMetaBadge("Crisis help"));
      if (resource.wheelchairAccessible) badges.push(createMetaBadge("Wheelchair access"));
      if (resource.cost) badges.push(createMetaBadge(resource.cost));
      if (resource.languages?.length) badges.push(createMetaBadge(resource.languages.join(", ")));

      return `
        <article class="resource-card card ${state.resource === resource.id ? "is-highlighted" : ""}" id="${escapeHtml(resource.id)}">
          <div class="resource-card__top">
            <div>
              <p class="eyebrow">${escapeHtml(resource.city)}</p>
              <h3>${escapeHtml(resource.name)}</h3>
            </div>
            ${category ? buildCategoryChip(category) : ""}
          </div>
          <p class="resource-card__summary">${escapeHtml(resource.summary)}</p>
          <p class="resource-card__location">${escapeHtml(resource.primaryCategory)} | ${escapeHtml(resource.address)}</p>
          <div class="resource-card__tags">
            ${resource.services.map((service) => `<span class="service-tag">${escapeHtml(service)}</span>`).join("")}
          </div>
          <div class="resource-card__meta">${badges.join("")}</div>
          <div class="card__footer">
            <div class="resource-card__actions">
              <a class="button button-primary button-small" href="${phoneHref(resource.contactPhone)}">Call ${escapeHtml(
                resource.contactPhone,
              )}</a>
              <a class="button button-secondary button-small" href="${escapeHtml(resource.website)}" target="_blank" rel="noreferrer">Visit Website</a>
            </div>
            <p class="card__note">${resource.lastVerified ? `Last reviewed ${escapeHtml(resource.lastVerified)}` : "Review date coming soon."}</p>
          </div>
        </article>
      `;
    })
    .join("");

  const countLabel = `${resources.length} resource${resources.length === 1 ? "" : "s"} found`;

  results.innerHTML = markup;
  countNode.textContent = countLabel;
  liveNode.textContent = countLabel;

  const hasResults = resources.length > 0;
  listShell.hidden = state.view === "map" && hasResults;
  emptyState.hidden = hasResults;

  if (hasResults) {
    results.hidden = false;
  } else {
    results.hidden = true;
  }

  const highlighted = state.resource ? document.getElementById(state.resource) : null;
  if (highlighted) {
    highlighted.scrollIntoView({ block: "center" });
  }
}

function renderActiveFilters(resources) {
  const container = document.querySelector("[data-active-filters]");
  const shell = document.querySelector("[data-active-filters-shell]");

  if (!container || !shell) {
    return;
  }

  const filters = [];

  if (state.q) filters.push({ key: "q", label: `Search: ${state.q}` });
  if (state.category) filters.push({ key: "category", label: state.category });
  if (state.city) filters.push({ key: "city", label: state.city });
  if (state.crisisOnly) filters.push({ key: "crisis", label: "Crisis only" });

  shell.hidden = filters.length === 0;
  container.innerHTML = filters
    .map(
      (filter) => `
        <button class="chip chip-button chip-removable" type="button" data-remove-filter="${escapeHtml(filter.key)}">
          <span>${escapeHtml(filter.label)}</span>
          <span aria-hidden="true">x</span>
        </button>
      `,
    )
    .join("");

  const counter = document.querySelector("[data-toolbar-note]");
  if (counter) {
    counter.textContent = `${resources.length} starter resources shown. ${STARTER_DATA_NOTE}`;
  }
}

function renderMapPreview(resources) {
  const preview = document.querySelector("[data-map-preview]");
  const note = document.querySelector("[data-map-note]");
  const layout = document.querySelector("[data-directory-layout]");
  const mapShell = document.querySelector(".map-shell");

  if (!preview || !note || !layout || !mapShell) {
    return;
  }

  layout.dataset.view = state.view;
  mapShell.hidden = state.view === "list";

  const mappable = resources.filter((resource) => resource.latitude && resource.longitude);
  note.textContent =
    state.view === "map"
      ? "Map-first view is enabled. Full list-map sync will be layered in next."
      : "Map shell is ready for later synchronized markers and styled tiles.";

  preview.innerHTML = mappable.length
    ? mappable
        .map(
          (resource) => `
            <li>
              <strong>${escapeHtml(resource.name)}</strong>
              <span>${escapeHtml(resource.city)}</span>
            </li>
          `,
        )
        .join("")
    : "<li>No mapped resources match the current filters yet.</li>";
}

function updateUi() {
  const filtered = sortResources(STARTER_RESOURCES.filter(matchesResource));

  syncControls();
  renderResults(filtered);
  renderActiveFilters(filtered);
  renderMapPreview(filtered);
}

function handleFormChanges() {
  const form = document.querySelector("[data-directory-form]");
  const clearButtons = document.querySelectorAll("[data-clear-filters]");
  const viewButtons = document.querySelectorAll("[data-view-toggle]");
  const activeFilters = document.querySelector("[data-active-filters]");
  const categoryButtons = document.querySelectorAll("[data-category-chip]");

  if (!form || !activeFilters) {
    return;
  }

  form.addEventListener("input", () => {
    state.q = form.elements.q.value.trim();
    state.category = form.elements.category.value;
    state.city = form.elements.city.value;
    state.sort = form.elements.sort.value;
    state.crisisOnly = form.elements.crisis.checked;
    state.resource = "";
    writeParams({
      q: state.q,
      category: state.category,
      city: state.city,
      sort: state.sort === "default" ? "" : state.sort,
      crisis: state.crisisOnly || "",
      resource: "",
    });
    updateUi();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  clearButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.q = "";
      state.category = "";
      state.city = "";
      state.crisisOnly = false;
      state.sort = "default";
      state.resource = "";
      writeParams({ q: "", category: "", city: "", crisis: "", sort: "", resource: "" });
      updateUi();
    });
  });

  viewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.view = button.dataset.value || "split";
      writeParams({ view: state.view === "split" ? "" : state.view });
      updateUi();
    });
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.category = state.category === button.dataset.value ? "" : button.dataset.value || "";
      state.resource = "";
      writeParams({ category: state.category, resource: "" });
      updateUi();
    });
  });

  activeFilters.addEventListener("click", (event) => {
    const target = event.target.closest("[data-remove-filter]");

    if (!target) {
      return;
    }

    const key = target.dataset.removeFilter;

    if (key === "q") state.q = "";
    if (key === "category") state.category = "";
    if (key === "city") state.city = "";
    if (key === "crisis") state.crisisOnly = false;

    writeParams({
      q: state.q,
      category: state.category,
      city: state.city,
      crisis: state.crisisOnly || "",
    });
    updateUi();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  syncStateFromUrl();
  populateControls();
  syncControls();
  handleFormChanges();
  updateUi();
});
