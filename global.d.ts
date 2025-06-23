declare namespace NodeJS {
  interface ProcessEnv {
    DB_HOST?: string;
    DB_USER?: string;
    DB_PASSWORD?: string;
    DB_NAME?: string;
    // Add more custom env variables here if needed
  }
}
