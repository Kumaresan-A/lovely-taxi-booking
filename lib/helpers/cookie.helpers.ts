// Helper functions for cookie operations (browser only)
// Usage: setCookie('name', 'value', { expires, path })

export interface CookieOptions {
  expires?: Date | string;
  path?: string;
  domain?: string;
  // Add more options as needed (e.g., secure, sameSite)
}

/**
 * Cookie domain options for local and production.
 * Usage: setCookie('name', 'value', { ...COOKIE_DOMAIN_OPTIONS.local })
 */
export const COOKIE_DOMAIN_OPTIONS = {
  // local: { domain: 'localhost' },
  local: {
    domain: "9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app",
  },
  production: { domain: "lovely-taxi-booking.vercel.app" },
};

export const DOMAIN = process.env.NEXT_PUBLIC_APP_URL;

export function setCookie(
  name: string,
  value: string,
  options: CookieOptions = {},
) {
  let cookieStr = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.expires) {
    const expires =
      options.expires instanceof Date
        ? options.expires.toUTCString()
        : options.expires;
    cookieStr += `; expires=${expires}`;
  }

  if (options.path) {
    cookieStr += `; path=${options.path}`;
  }

  if (options.domain) {
    cookieStr += `; domain=${options.domain}`;
  }

  document.cookie = cookieStr;
}

export function getCookie(name: string): string | null {
  const match = document.cookie.match(
    new RegExp("(^| )" + encodeURIComponent(name) + "=([^;]+)"),
  );
  return match ? decodeURIComponent(match[2]) : null;
}

export function deleteCookie(name: string, path: string = "/") {
  setCookie(name, "", { expires: new Date(0), path });
}
