import Medusa from "@medusajs/js-sdk"


const baseConfig = {
  baseUrl: process.env.MEDUSA_BACKEND_URL || "http://localhost:9000",
  debug: process.env.NODE_ENV === "development",
  publishableKey: process.env.MEDUSA_PUBLISHABLE_KEY,
  auth: {
    type: "jwt" as const,
    jwtTokenStorageMethod: "memory" as const,
  },
}

export const sdk = new Medusa(baseConfig)


export const adminSdk = new Medusa({
  ...baseConfig,
  auth: {
    ...baseConfig.auth,
    type: "session",
  },
})