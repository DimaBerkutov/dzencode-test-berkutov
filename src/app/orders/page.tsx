import { getOrders, getProducts } from '@/lib/mock-db';
import messages from '@/messages/en.json';

import Summary from './Summary';
import styles from './page.module.scss';

export const dynamic = 'force-dynamic';

export default function OrdersPage() {
  return (
    <main className={styles.orders}>
      <div className={styles.orders__card}>
        <h1 className={styles.orders__title}>{messages.orders.title}</h1>
        <div className={styles.orders__summary}>
          <Summary orders={getOrders()} products={getProducts()} />
        </div>
      </div>
    </main>
  );
}
