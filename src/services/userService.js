import api from "../api/axios";

export const getUserProfile = async () => {
  const response = await api.get("users/profile");

  return response.data;
};

export const updateUserProfile = async (payload) => {
  const response = await api.patch(
    "users/profile",
    payload
  );

  return response.data;
};

export const changePassword = async (payload) => {
  const response = await api.patch(
    "users/change-password",
    payload
  );

  return response.data;
};
