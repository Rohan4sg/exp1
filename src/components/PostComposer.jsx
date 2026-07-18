import PlatformSelector from "./PlatformSelector";
import CharacterCounter from "./CharacterCounter";
import Loader from "./Loader";
import DraftList from "./DraftList";

import usePost from "../hooks/usePost";

function PostComposer() {
  const {
    platform,
    setPlatform,
    post,
    setPost,
    loading,
    drafts,
    editingId,
    maxLength,
    isValid,
    handleSave,
    handleDelete,
    handleEdit,
  } = usePost();

  return (
    <div className="composer">
      <PlatformSelector
        platform={platform}
        setPlatform={setPlatform}
      />

      <textarea
        rows="8"
        placeholder="Write your post..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <CharacterCounter
        currentLength={post.length}
        maxLength={maxLength}
      />

      {!isValid && (
        <p className="error">
          Character limit exceeded!
        </p>
      )}

      {loading && <Loader />}

      <button onClick={handleSave}>
        {editingId ? "Update Draft" : "Save Draft"}
      </button>

      <DraftList
        drafts={drafts}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default PostComposer;