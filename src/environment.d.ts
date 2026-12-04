declare global {
  namespace NodeJS {
    interface ProcessEnv {
      POSTGRES_URL: string
      PAYLOAD_SECRET: string
      NEXT_PUBLIC_SERVER_URL?: string
      VERCEL_PROJECT_PRODUCTION_URL?: string
      BLOB_READ_WRITE_TOKEN?: string
      CRON_SECRET?: string
    }
  }
}

export {}
