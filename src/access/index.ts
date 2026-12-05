import type { Access, CollectionConfig, PayloadRequest } from 'payload'

/** Anyone (including anonymous visitors) may perform the operation. */
export const anyone: Access = () => true

/** Only a logged-in admin user may perform the operation. */
export const authenticated = ({ req }: { req: PayloadRequest }): boolean => Boolean(req.user)

/**
 * Default access for public site content: everybody can read it,
 * only logged-in editors can change it.
 */
export const publicContentAccess: NonNullable<CollectionConfig['access']> = {
  create: authenticated,
  delete: authenticated,
  read: anyone,
  update: authenticated,
}
