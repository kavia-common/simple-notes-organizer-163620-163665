/**
 * Modal dialog for creating or editing a note.
 */
export function NoteModal({ open, initial = {}, categories = [] }) {
  if (!open) return "";
  const isEdit = Boolean(initial && (initial.id || initial._id));
  const id = initial.id ?? initial._id ?? "";
  const title = initial.title || "";
  const content = initial.content || "";
  const category = initial.category || "";

  return `
    <div class="modal-backdrop" data-role="backdrop">
      <div class="modal">
        <div class="modal-header">
          <h2>${isEdit ? "Edit Note" : "New Note"}</h2>
          <button class="icon-btn" data-action="close-modal" title="Close">✕</button>
        </div>
        <form class="modal-form" data-role="${isEdit ? "edit-note-form" : "new-note-form"}" data-id="${encodeURIComponent(id)}">
          <label class="form-field">
            <span class="label">Title</span>
            <input name="title" value="${escapeHtml(title)}" placeholder="Note title" />
          </label>
          <label class="form-field">
            <span class="label">Category</span>
            <select name="category">
              <option value="">Uncategorized</option>
              ${categories
                .map((c) => {
                  const value = c.name ?? c.id ?? c;
                  const label = c.name ?? c;
                  const selected = value === category ? "selected" : "";
                  return `<option value="${escapeHtml(value)}" ${selected}>${escapeHtml(label)}</option>`;
                })
                .join("")}
            </select>
          </label>
          <label class="form-field">
            <span class="label">Content</span>
            <textarea name="content" rows="8" placeholder="Write your note...">${escapeHtml(content)}</textarea>
          </label>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button class="btn btn-primary" data-action="${isEdit ? "save-edit" : "save-new"}">${isEdit ? "Save" : "Create"}</button>
          </div>
        </form>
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
