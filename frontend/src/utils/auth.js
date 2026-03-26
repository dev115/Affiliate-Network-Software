
export const setAuthCookies = (token, phone, name = null) => {
  const maxAge = 60 * 60; // 1 hour (matches JWT expiry)

  // Token cookie
  document.cookie = `token=${encodeURIComponent(token)}; path=/; max-age=${maxAge}; SameSite=Strict`;

  // Phone cookie
  document.cookie = `phone=${encodeURIComponent(phone)}; path=/; max-age=${maxAge}; SameSite=Strict`;

  // Optional: User data cookie (name, expandable for avatar/email/etc.)
  if (name) {
    const userData = { name };
    document.cookie = `user=${encodeURIComponent(JSON.stringify(userData))}; path=/; max-age=${maxAge}; SameSite=Strict`;
  }
};

// Clear all authentication cookies (for logout)
export const clearAuthCookies = () => {
  document.cookie = 'token=; path=/; max-age=0; SameSite=Strict';
  document.cookie = 'phone=; path=/; max-age=0; SameSite=Strict';
  document.cookie = 'user=; path=/; max-age=0; SameSite=Strict';
};

// Read a cookie by name
export const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return decodeURIComponent(parts.pop().split(';').shift());
  }
  return null;
};

// Get logged-in user's name
export const getUserName = () => {
  const userCookie = getCookie("user");
  if (userCookie) {
    try {
      const data = JSON.parse(userCookie);
      return data.name || "";
    } catch (err) {
      console.error("Failed to parse user cookie:", err);
      return "";
    }
  }
  return "";
};

// Get full auth info as an object
export const getAuthInfo = () => {
  return {
    token: getCookie("token"),
    phone: getCookie("phone"),
    userName: getUserName(),
  };
};

// Check if user is logged in
export const isLoggedIn = () => {
  return Boolean(getCookie("token"));
};