import { HOME_PAGE } from '@/lib/routes';

export const RETURN_PATH_COOKIE = 'returnPath';
export const RETURN_PATH_DURATION = 60 * 10;

export function getSafeReturnPath(value: string | undefined): string {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return HOME_PAGE;
  return value;
}
