import type { AuthProviderProps } from 'react-oidc-context'
import { IAS_AUTHORITY, OIDC_CLIENT_ID, REDIRECT_URI } from '../config/env'

export const oidcConfig: AuthProviderProps = {
  authority: IAS_AUTHORITY,
  client_id: OIDC_CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  response_type: 'code',
  scope: 'openid profile email',
  automaticSilentRenew: false,
  loadUserInfo: true,
}
