// Add Node.js process type definitions
declare const process: {
  env: {
    [key: string]: string | undefined;
  };
} | undefined;

/**
 * Get environment variable with a default value
 * @param key - Environment variable name
 * @param defaultValue - Default value if the environment variable is not set
 * @returns The environment variable value or the default value
 */
export const getEnv = (key: string, defaultValue: string = ''): string => {
  if (typeof process === 'undefined' || !process?.env) return defaultValue;
  return process.env[key] || defaultValue;
};

/**
 * Check if the current environment is production
 * @returns boolean - True if the environment is production
 */
export const isProduction = (): boolean => 
  getEnv('NODE_ENV', 'development') === 'production';
