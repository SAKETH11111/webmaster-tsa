import {
  ACCESSIBILITY_OPTIONS,
  CITY_OPTIONS,
  COST_OPTIONS,
  SERVICE_AREA_OPTIONS,
} from "../data/site.js";
import { CATEGORY_TAXONOMY } from "../data/taxonomy.js";
import { escapeHtml } from "./helpers.js";

function populateSubmitFields() {
  const primaryCategory = document.querySelector("#primary-category");
  const secondaryCategories = document.querySelector("[data-secondary-categories]");
  const citySelect = document.querySelector("#resource-city");
  const serviceArea = document.querySelector("[data-service-area-options]");
  const costSelect = document.querySelector("#resource-cost");
  const accessibilityGroup = document.querySelector("[data-accessibility-options]");

  if (primaryCategory) {
    primaryCategory.innerHTML = `
      <option value="">Select a category</option>
      ${CATEGORY_TAXONOMY.map(
        (category) => `<option value="${escapeHtml(category.label)}">${escapeHtml(category.label)}</option>`,
      ).join("")}
    `;
  }

  if (secondaryCategories) {
    secondaryCategories.innerHTML = CATEGORY_TAXONOMY.map(
      (category) => `
        <label class="choice">
          <input type="checkbox" name="secondaryCategories" value="${escapeHtml(category.label)}" />
          <span>${escapeHtml(category.label)}</span>
        </label>
      `,
    ).join("");
  }

  if (citySelect) {
    citySelect.innerHTML = `
      <option value="">Choose a city</option>
      ${CITY_OPTIONS.map((city) => `<option value="${escapeHtml(city)}">${escapeHtml(city)}</option>`).join("")}
    `;
  }

  if (serviceArea) {
    serviceArea.innerHTML = SERVICE_AREA_OPTIONS.map(
      (option) => `
        <label class="choice">
          <input type="checkbox" name="serviceArea" value="${escapeHtml(option)}" />
          <span>${escapeHtml(option)}</span>
        </label>
      `,
    ).join("");
  }

  if (costSelect) {
    costSelect.innerHTML = `
      <option value="">Select if known</option>
      ${COST_OPTIONS.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join("")}
    `;
  }

  if (accessibilityGroup) {
    accessibilityGroup.innerHTML = ACCESSIBILITY_OPTIONS.map(
      (option) => `
        <label class="choice">
          <input type="checkbox" name="accessibilityFeatures" value="${escapeHtml(option)}" />
          <span>${escapeHtml(option)}</span>
        </label>
      `,
    ).join("");
  }
}

function initSubmitForm() {
  const form = document.querySelector("[data-submit-form]");
  const status = document.querySelector("[data-submit-status]");

  if (!form || !status) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const name = form.elements.resourceName.value.trim();
    const submitter = form.elements.submitterName.value.trim();

    status.hidden = false;
    status.innerHTML = `
      <h3>Submission shell ready</h3>
      <p>Thanks, ${escapeHtml(submitter)}. <strong>${escapeHtml(
        name,
      )}</strong> has been captured in the scaffold success state and is ready for a later review-flow hookup.</p>
      <p>Next phase can connect this form to static-friendly handling, moderation, and normalized dataset updates without changing the page structure.</p>
      <div class="card__footer">
        <a class="button button-secondary button-small" href="directory.html">Browse Directory</a>
        <a class="button button-secondary button-small" href="about.html#review-methodology">Review Process</a>
      </div>
    `;

    form.reset();
    form.querySelector("#resource-name")?.focus();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  populateSubmitFields();
  initSubmitForm();
});
