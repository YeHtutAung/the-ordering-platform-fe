import type { AuthProviderProps } from 'react-oidc-context'
import { IAS_AUTHORITY, OIDC_CLIENT_ID } from '../config/env'

export const oidcConfig: AuthProviderProps = {
  authority: IAS_AUTHORITY,
  client_id: OIDC_CLIENT_ID,
  redirect_uri: 'http://localhost:3000/callback',
  response_type: 'code',
  scope: 'openid profile email',
  automaticSilentRenew: false,
  loadUserInfo: true,
}
