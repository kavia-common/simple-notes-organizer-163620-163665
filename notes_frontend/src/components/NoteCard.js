/**
 * Single note card with title, content preview, category chip, and actions.
 */
export function NoteCard({ note }) {
  const id = note.id ?? note._id ?? "";
  const title = note.title || "Untitled";
  const content = note.content || "";
  const category = note.category || "";

  return `
    <div class="note-card" data-id="${encodeURIComponent(id)}">
      <div class="note-card-header">
        <h3 class="note-title">${escapeHtml(title)}</h3>
        ${category ? `<span class="chip">${escapeHtml(category)}</span>` : ""}
      </div>
      <div class="note-content">${escapeHtml(content).slice(0, 240)}${content.length > 240 ? "..." : ""}</div>
      <div class="note-actions">
        <button class="btn btn-secondary" data-action="edit" data-id="${encodeURIComponent(id)}">Edit</button>
        <button class="btn btn-danger" data-action="delete" data-id="${encodeURIComponent(id)}">Delete</button>
      </div>
    </div>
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
