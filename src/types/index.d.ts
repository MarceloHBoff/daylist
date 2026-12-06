import NextAuth, { DefaultSession } from 'next-auth'

import { ReactNode } from 'react'

export type ComponentProps = {
  children: ReactNode
}

declare module 'next-auth' {
  interface Session {
    user: DefaultSession['user'] & {
      id: string
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string
    refreshToken?: string
    expiresAt?: number
    scope?: string
  }
}
