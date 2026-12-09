'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { classNames } from '@/lib/classNames';

import Avatar from './Avatar';
import LinkLabel from './LinkLabel';
import styles from './Sidebar.module.scss';

const links = [
  { key: 'orders', href: '/orders' },
  { key: 'groups', href: '/groups' },
  { key: 'products', href: '/products' },
  { key: 'users', href: '/users' },
  { key: 'statistics', href: '/statistics' },
  { key: 'settings', href: '/settings' },
] as const;

export default function Sidebar() {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebar__avatar}>
        <Avatar />
      </div>
      <nav aria-label={t('sidebar.navigation')}>
        <ul className={styles.sidebar__list}>
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);

            return (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className={classNames(styles.sidebar__link, isActive && styles['sidebar__link--active'])}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <LinkLabel>{t(`sidebar.${link.key}`)}</LinkLabel>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
