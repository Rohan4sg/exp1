import { useEffect, useState } from "react";

import validationStrategies from "../strategies/validationStrategies";

import {
  getDrafts,
  saveDraft,
  updateDraft,
  deleteDraft,
} from "../services/draftService";

import { saveDraftToServer } from "../services/mockApi";

import retry from "../services/retry";

function usePost() {
  const [platform, setPlatform] = useState("twitter");
  const [post, setPost] = useState("");
  const [loading, setLoading] = useState(false);
  const [drafts, setDrafts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setDrafts(getDrafts());
  }, []);

  const maxLength = validationStrategies[platform].limit;

  const isValid =
    validationStrategies[platform].validate(post);

  const handleSave = async () => {
    if (!isValid) {
      alert("Character limit exceeded!");
      return;
    }

    setLoading(true);

    try {
      await retry(() =>
        saveDraftToServer({
          platform,
          post,
        })
      );

      if (editingId) {
        updateDraft({
          id: editingId,
          platform,
          post,
        });

        alert("Draft Updated Successfully!");
      } else {
        saveDraft({
          platform,
          post,
        });

        alert("Draft Saved Successfully!");
      }

      setDrafts(getDrafts());

      setPost("");
      setPlatform("twitter");
      setEditingId(null);
    } catch (error) {
      alert(error.message);
    }

    setLoading(false);
  };

  const handleDelete = (id) => {
    deleteDraft(id);
    setDrafts(getDrafts());
  };

  const handleEdit = (draft) => {
    setEditingId(draft.id);
    setPlatform(draft.platform);
    setPost(draft.post);
  };

  return {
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
  };
}

export default usePost;