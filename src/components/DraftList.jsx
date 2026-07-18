function DraftList({ drafts, onEdit, onDelete }) {
  return (
    <div className="draft-list">
      <h2>Saved Drafts</h2>

      {drafts.length === 0 ? (
        <p>No drafts available.</p>
      ) : (
        drafts.map((draft) => (
          <div key={draft.id} className="draft-card">
            <h3>{draft.platform.toUpperCase()}</h3>

            <p>{draft.post}</p>

            <div className="draft-buttons">
              <button onClick={() => onEdit(draft)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDelete(draft.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default DraftList;