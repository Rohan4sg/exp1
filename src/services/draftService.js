const STORAGE_KEY = "drafts";

export function getDrafts() {
  const drafts = localStorage.getItem(STORAGE_KEY);
  return drafts ? JSON.parse(drafts) : [];
}

export function saveDraft(draft) {
  const drafts = getDrafts();

  drafts.push({
    id: Date.now(),
    ...draft,
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
}

export function updateDraft(updatedDraft) {
  const drafts = getDrafts().map((draft) =>
    draft.id === updatedDraft.id ? updatedDraft : draft
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
}

export function deleteDraft(id) {
  const drafts = getDrafts().filter((draft) => draft.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
}