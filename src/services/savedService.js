import api from "../api/axios";

export const getSavedPosts = async () => {
  const response = await api.get("save/");

  return response.data;
};

export const savePost = async (postId) => {
  const response = await api.post(`save/${postId}`);

  return response.data;
};

export const unsavePost = async (postId) => {
  const response = await api.delete(`save/${postId}`);

  return response.data;
};
