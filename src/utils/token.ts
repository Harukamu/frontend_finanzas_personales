export function setToken(token: string) {
  localStorage.setItem("access", token);
}

export function getToken(): string | null {
  return localStorage.getItem("access");
}

export function removeToken() {
  localStorage.removeItem("access");
}

export function setRefreshToken(token: string) {
  localStorage.setItem("refresh", token);
}

export function getRefreshToken(): string | null {
  return localStorage.getItem("refresh");
}
