'use client';

import 'leaflet/dist/leaflet.css';
import { useLocale, useTranslations } from 'next-intl';
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';

import type { WarehouseStatistics } from '@/lib/statistics';

import styles from './WarehouseMap.module.scss';

const UKRAINE_CENTER: [number, number] = [49, 31.4];
const MAP_ZOOM = 5;

interface WarehouseMapProps {
  warehouses: WarehouseStatistics[];
}

export default function WarehouseMap({ warehouses }: WarehouseMapProps) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <MapContainer center={UKRAINE_CENTER} zoom={MAP_ZOOM} className={styles['warehouse-map']}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {warehouses.map((warehouse) => (
        <CircleMarker
          key={warehouse.id}
          center={[warehouse.lat, warehouse.lng]}
          radius={8 + warehouse.orders.length * 2}
          className={styles['warehouse-map__marker']}
        >
          <Popup>
            <p className={styles['warehouse-map__name']}>{warehouse.name[locale]}</p>
            <ul className={styles['warehouse-map__orders']}>
              {warehouse.orders.map((order) => (
                <li key={order.id}>{order.title[locale]}</li>
              ))}
            </ul>
            <p className={styles['warehouse-map__count']}>
              {t('statistics.productsInWarehouse', { count: warehouse.productsCount })}
            </p>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
