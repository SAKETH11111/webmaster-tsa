import { SITE_META } from "../data/site.js";
import { SPOTLIGHT_CONFIG } from "../data/spotlights.js";
import { STARTER_RESOURCES } from "../data/resources.js";
import { CATEGORY_TAXONOMY, getCategoryByLabel } from "../data/taxonomy.js";
import { buildCategoryChip, escapeHtml } from "./helpers.js";

function renderCategories() {
  const container = document.querySelector("[data-home-categories]");

  if (!container) {
    return;
  }

  const visibleCategories = CATEGORY_TAXONOMY.filter((category) => category.showOnHome);

  container.innerHTML = visibleCategories
    .map(
      (category) => `
        <a class="browse-card" href="directory.html?category=${encodeURIComponent(category.label)}">
          <span class="browse-card__icon" aria-hidden="true">${buildCategoryChip(category, "chip--icon-only")}</span>
          <span class="browse-card__title">${escapeHtml(category.label)}</span>
          <span class="browse-card__text">${escapeHtml(category.description)}</span>
        </a>
      `,
    )
    .join("");
}

function renderSpotlights() {
  const container = document.querySelector("[data-home-spotlights]");

  if (!container) {
    return;
  }

  const spotlights = SPOTLIGHT_CONFIG.slice()
    .sort((a, b) => a.priority - b.priority)
    .map((spotlight) => {
      const resource = STARTER_RESOURCES.find((entry) => entry.id === spotlight.resourceId);
      const category = getCategoryByLabel(resource?.primaryCategory || "");

      if (!resource || !category) {
        return "";
      }

      return `
        <article class="spotlight-card card" data-reveal>
          <img class="spotlight-card__image" src="${escapeHtml(spotlight.image || resource.image || "")}" alt="${escapeHtml(spotlight.headline)}" />
          <div class="spotlight-card__body">
            <div class="eyebrow-row">
              <span class="eyebrow">${escapeHtml(spotlight.themeTag || "Featured Resource")}</span>
              <span class="spotlight-card__city">${escapeHtml(resource.city)}</span>
            </div>
            <h3>${escapeHtml(spotlight.headline)}</h3>
            <p>${escapeHtml(spotlight.spotlightSummary)}</p>
            <div class="spotlight-card__note">
              <strong>Why it matters:</strong> ${escapeHtml(spotlight.reasonForFeature)}
            </div>
            <div class="card__footer">
              ${buildCategoryChip(category)}
              <a class="button button-secondary button-small" href="directory.html?resource=${encodeURIComponent(resource.id)}">${escapeHtml(
                spotlight.ctaLabel || "View Resource",
              )}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  container.innerHTML = spotlights;
}

function renderMetrics() {
  const container = document.querySelector("[data-home-metrics]");

  if (!container) {
    return;
  }

  const featuredCount = STARTER_RESOURCES.filter((resource) => resource.featured).length;
  const citiesCovered = new Set(STARTER_RESOURCES.map((resource) => resource.city)).size;

  container.innerHTML = `
    <article class="metric-card">
      <span class="eyebrow">Starter Dataset</span>
      <strong>${STARTER_RESOURCES.length} resources</strong>
      <p>Initial schema-backed entries are ready for expansion in the directory.</p>
    </article>
    <article class="metric-card">
      <span class="eyebrow">Service Area</span>
      <strong>${escapeHtml(SITE_META.serviceAreaShort)}</strong>
      <p>${citiesCovered} normalized place labels already scaffold search and filters.</p>
    </article>
    <article class="metric-card">
      <span class="eyebrow">Featured Support</span>
      <strong>${featuredCount} spotlight-ready resources</strong>
      <p>Homepage spotlight data can stay synced with the main dataset instead of being duplicated.</p>
    </article>
    <article class="metric-card">
      <span class="eyebrow">Trust Signal</span>
      <strong>Source-cited foundation</strong>
      <p>Research, IA, and shared components are aligned before later page-specific polish begins.</p>
    </article>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderSpotlights();
  renderMetrics();
});
