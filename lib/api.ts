const API_PREFIX = 'api';
const AUTH_PREFIX = 'auth';

export const RECIPES_API = `${API_PREFIX}/recipes`;
export const UPLOAD_API = `${API_PREFIX}/upload`;
export const LOGIN_API = `${API_PREFIX}/${AUTH_PREFIX}/login`;
export const LOGOUT_API = `${API_PREFIX}/${AUTH_PREFIX}/logout`;
export const ME_API = `${API_PREFIX}/${AUTH_PREFIX}/me`;


export const VERSION_HEADER = "X-Recipes-Version";
