const Access_Token_key = "access_token";

export const getToken = () => {
  return localStorage.getItem(Access_Token_key);
};

export const setToken = (token: string) => {
  localStorage.setItem(Access_Token_key, token);
};

export const removeToken = () => {
  localStorage.removeItem(Access_Token_key);
};
