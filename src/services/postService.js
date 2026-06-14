import api from "../api/axios";

export const getFeedPosts = async () => {
  const response = await api.get("feed");

  return response.data;
};

export const searchFeedPosts = async (
  query,
  page = 1,
  limit = 10
) => {
  const response = await api.get(
    `/feed/search?query=${query}&page=${page}&limit=${limit}`
  );

  return response.data;
};

export const getMyPosts = async () => {
  const response = await api.get("posts/my-posts");

  return response.data;
};

export const createPost = async (formData) => {
  const response = await api.post(
    "posts/",
    formData
  );

  return response.data;
};

export const updatePost = async (
  postId,
  payload
) => {
  const response = await api.patch(
    `posts/${postId}`,
    payload
  );

  return response.data;
};

export const deletePost = async (postId) => {
  const response = await api.delete(
    `posts/${postId}`
  );

  return response.data;
};

export const getPostById = async (
  postId
) => {
  const response = await api.get(
    `posts/${postId}`
  );

  return response.data;
};
