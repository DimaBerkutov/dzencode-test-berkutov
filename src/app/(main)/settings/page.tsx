import Settings from '@/components/Settings/Settings';
import { getCurrentUser } from '@/lib/server/session';

export default async function SettingsPage() {
  return <Settings user={await getCurrentUser()} />;
}
