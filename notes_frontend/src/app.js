/* global FormData, alert, confirm, console */
/* eslint-env browser */
/**
 * App entry module that renders the notes UI and binds events.
 */
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { NoteCard } from "./components/NoteCard";
import { NoteModal } from "./components/NoteModal";
import {
  getNotes,
  getCategories,
  createNote,
  updateNote,
  deleteNote,
} from "./api";

/**
 * Basic client-side state. Not using any framework to keep dependencies minimal.
 */
const state = {
  notes: [],
  categories: [],
  search: "",
  category: "",
  modalOpen: false,
  modalInitial: null,
};

function qs(root, sel) {
  return (root || document).querySelector(sel);
}
function qsa(root, sel) {
  return Array.from((root || document).querySelectorAll(sel));
}

function render() {
  const app = qs(document, "#app");
  if (!app) return;

  app.innerHTML = `
    <div class="layout">
      ${Header({
        onSearch: () => {},
        searchValue: state.search,
      })}
      <div class="content">
        ${Sidebar({
          categories: state.categories,
          activeCategory: state.category,
        })}
        <main class="main">
          <div class="toolbar">
            <div class="summary">
              ${state.search || state.category ? "Filtered results" : "All Notes"}
            </div>
            <div class="spacer"></div>
            <button class="btn btn-primary" data-action="new-note">+ New Note</button>
          </div>
          <div class="notes-grid">
            ${state.notes.map((n) => NoteCard({ note: n })).join("")}
          </div>
        </main>
      </div>
      ${NoteModal({
        open: state.modalOpen,
        initial: state.modalInitial,
        categories: state.categories,
      })}
    </div>
  `;

  bindEvents(app);
}

function bindEvents(root) {
  // Search events
  const searchBtn = qsa(root, "[data-action='search']");
  searchBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.closest(".search-form")?.querySelector("input[name='q']");
      const q = input ? input.value : "";
      state.search = q;
      refreshNotes();
    });
  });

  // New note open modal
  qsa(root, "[data-action='new-note']").forEach((b) =>
    b.addEventListener("click", () => {
      openModal(null);
    })
  );

  // Category selection
  qsa(root, ".category-item").forEach((item) => {
    item.addEventListener("click", () => {
      const category = decodeURIComponent(item.getAttribute("data-category") || "");
      state.category = category;
      refreshNotes();
    });
  });

  // Edit/Delete actions on cards
  qsa(root, "[data-action='edit']").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = decodeURIComponent(btn.getAttribute("data-id") || "");
      const note = state.notes.find((n) => (n.id ?? n._id) === id);
      openModal(note || null);
    })
  );

  qsa(root, "[data-action='delete']").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const id = decodeURIComponent(btn.getAttribute("data-id") || "");
      if (confirm("Delete this note?")) {
        try {
          await deleteNote(id);
          await refreshNotes();
        } catch (err) {
          alert(`Failed to delete: ${err.message || "Unknown error"}`);
        }
      }
    })
  );

  // Modal events
  qsa(root, "[data-action='close-modal'], [data-role='backdrop']").forEach((el) =>
    el.addEventListener("click", (e) => {
      const isBackdrop = e.target?.getAttribute("data-role") === "backdrop";
      const isButton = e.currentTarget?.getAttribute("data-action") === "close-modal";
      if (isBackdrop || isButton) {
        closeModal();
      }
    })
  );

  const newForm = qs(root, "form[data-role='new-note-form']");
  if (newForm) {
    newForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(newForm);
      const payload = {
        title: (fd.get("title") || "").toString().trim(),
        category: (fd.get("category") || "").toString(),
        content: (fd.get("content") || "").toString(),
      };
      try {
        await createNote(payload);
        closeModal();
        await refreshNotes();
      } catch (err) {
        alert(`Failed to create: ${err.message || "Unknown error"}`);
      }
    });
  }

  const editForm = qs(root, "form[data-role='edit-note-form']");
  if (editForm) {
    editForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = decodeURIComponent(editForm.getAttribute("data-id") || "");
      const fd = new FormData(editForm);
      const payload = {
        title: (fd.get("title") || "").toString().trim(),
        category: (fd.get("category") || "").toString(),
        content: (fd.get("content") || "").toString(),
      };
      try {
        await updateNote(id, payload);
        closeModal();
        await refreshNotes();
      } catch (err) {
        alert(`Failed to save: ${err.message || "Unknown error"}`);
      }
    });
  }
}

function openModal(initial) {
  state.modalOpen = true;
  state.modalInitial = initial;
  render();
}

function closeModal() {
  state.modalOpen = false;
  state.modalInitial = null;
  render();
}

async function refreshNotes() {
  try {
    const notes = await getNotes({ q: state.search, category: state.category });
    state.notes = Array.isArray(notes) ? notes : notes?.items || [];
  } catch (err) {
    console.error(err);
    state.notes = [];
  }
  render();
}

async function loadCategories() {
  try {
    const cats = await getCategories();
    state.categories = Array.isArray(cats) ? cats : cats?.items || [];
  } catch {
    // Fallback: basic defaults if categories endpoint not available.
    state.categories = ["Personal", "Work", "Ideas"];
  }
}

/**
 * PUBLIC_INTERFACE
 * startApp bootstraps the application and performs initial fetch.
 */
export async function startApp() {
  await loadCategories();
  await refreshNotes();
}
