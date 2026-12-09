import { NextResponse } from 'next/server';

import { createCookieOptions } from '@/lib/server/cookies';
import { createToken, SESSION_COOKIE, SESSION_DURATION } from '@/lib/server/jwt';
import { verifyPassword } from '@/lib/server/password';
import { RETURN_PATH_COOKIE } from '@/lib/server/returnPath';
import { findUserRecordByEmail, toUser } from '@/lib/server/users';
import { isRecord, parseLoginInput } from '@/lib/validation';

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });

  const { data, errors } = parseLoginInput(body);
  if (errors) return NextResponse.json({ errors }, { status: 400 });

  const userRecord = findUserRecordByEmail(data.email);
  if (!userRecord || !verifyPassword(data.password, userRecord.passwordHash)) {
    return NextResponse.json({ errors: { password: 'invalidCredentials' } }, { status: 401 });
  }

  const user = toUser(userRecord);
  const response = NextResponse.json(user);

  response.cookies.set(SESSION_COOKIE, await createToken(user), createCookieOptions(SESSION_DURATION));
  response.cookies.delete(RETURN_PATH_COOKIE);

  return response;
}
