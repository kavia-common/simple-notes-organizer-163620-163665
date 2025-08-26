/* eslint-env browser */
/**
 * Header with app title, global search, and new note button.
 * Minimalistic light style using provided palette.
 */
export function Header({ searchValue }) {
  return `
    <header class="app-header">
      <div class="app-brand">Simple Notes</div>
      <form class="search-form" onsubmit="return false">
        <input name="q" value="${escapeHtml(searchValue || "")}" class="search-input" placeholder="Search notes..." />
        <button class="btn btn-primary" data-action="search">Search</button>
      </form>
      <div class="header-actions">
        <button class="btn btn-accent" data-action="new-note">+ New Note</button>
      </div>
    </header>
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
