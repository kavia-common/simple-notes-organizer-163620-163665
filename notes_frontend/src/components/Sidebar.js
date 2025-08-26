/* eslint-env browser */
/**
 * Sidebar with categories list and "All Notes" quick filter.
 */
export function Sidebar({ categories = [], activeCategory = "" }) {
  const items = [
    { id: "", name: "All Notes" },
    ...categories.map((c) => ({ id: c.id ?? c, name: c.name ?? c })),
  ];
  return `
    <aside class="sidebar">
      <nav class="category-list">
        ${items
          .map(
            (cat) => `
          <button class="category-item ${cat.id === activeCategory ? "active" : ""}" data-category="${encodeURIComponent(cat.id)}">
            ${escapeHtml(cat.name)}
          </button>
        `
          )
          .join("")}
      </nav>
    </aside>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
