import { cookies } from 'next/headers';

import Login from '@/components/Login/Login';
import { getSafeReturnPath, RETURN_PATH_COOKIE } from '@/lib/server/returnPath';

export default async function LoginPage() {
  const returnPath = (await cookies()).get(RETURN_PATH_COOKIE)?.value;

  return <Login redirectTo={getSafeReturnPath(returnPath)} />;
}
