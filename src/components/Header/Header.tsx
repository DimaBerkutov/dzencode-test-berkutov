import LanguageSwitch from '@/components/LanguageSwitch/LanguageSwitch';
import Logo from '@/components/Logo/Logo';
import { HOME_PAGE } from '@/lib/routes';

import ActiveSessions from './ActiveSessions';
import Clock from './Clock';
import Search from './Search';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <Logo href={HOME_PAGE} isAdaptive />
      <div className={styles.header__search}>
        <Search />
      </div>
      <div className={styles.header__sessions}>
        <ActiveSessions />
      </div>
      <div className={styles.header__clock}>
        <Clock />
      </div>
      <div className={styles.header__language}>
        <LanguageSwitch isCompact />
      </div>
    </header>
  );
}
