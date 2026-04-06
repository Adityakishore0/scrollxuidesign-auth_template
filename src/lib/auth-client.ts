export async function getUser() {
  try {
    const response = await fetch("/api/user", {
      credentials: "include",
    });
    if (!response.ok) return null;
    return response.json();
  } catch (err) {
    return null;
  }
}

export async function logout() {
  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    if (response.ok) {
      window.location.href = "/login";
    }
  } catch (err) {
    console.error("Logout error:", err);
  }
}

export function setErrorMessage(message: string) {
  sessionStorage.setItem("errorMessage", message);
}

export function getErrorMessage() {
  const message = sessionStorage.getItem("errorMessage");
  sessionStorage.removeItem("errorMessage");
  return message;
}
