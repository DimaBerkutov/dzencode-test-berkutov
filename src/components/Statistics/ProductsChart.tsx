'use client';

import { useTranslations } from 'next-intl';
import { Bar, BarChart, CartesianGrid, LabelList, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { TypeStatistics } from '@/lib/statistics';
import { PRODUCT_STATUSES } from '@/types/product';

import styles from './ProductsChart.module.scss';

const BAR_RADIUS: [number, number, number, number] = [4, 4, 0, 0];

interface ProductsChartProps {
  data: TypeStatistics[];
}

export default function ProductsChart({ data }: ProductsChartProps) {
  const t = useTranslations();
  const rows = data.map((row) => ({ ...row, label: t(`productTypes.${row.type}`) }));

  return (
    <div className={styles['products-chart']}>
      <div className={styles['products-chart__plot']}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -24 }} barCategoryGap="30%">
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: 'var(--chart-text)' }} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: 'var(--chart-text)' }} />
            <Tooltip
              cursor={{ fill: 'var(--chart-cursor)' }}
              contentStyle={{ border: '1px solid var(--chart-grid)', borderRadius: 4 }}
              itemStyle={{ color: 'var(--chart-tooltip-text)' }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              verticalAlign="top"
              height={32}
              formatter={(value) => <span className={styles['products-chart__legend']}>{value}</span>}
            />
            {PRODUCT_STATUSES.map((status, index) => (
              <Bar
                key={status}
                dataKey={status}
                name={t(`common.status.${status}`)}
                stackId="status"
                fill={`var(--chart-${status})`}
                stroke="var(--chart-surface)"
                strokeWidth={2}
                radius={index === PRODUCT_STATUSES.length - 1 ? BAR_RADIUS : undefined}
              >
                <LabelList
                  dataKey={status}
                  position="center"
                  fill={`var(--chart-${status}-label)`}
                  formatter={(value) => (value ? value : '')}
                />
              </Bar>
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <details className={styles['products-chart__details']}>
        <summary className={styles['products-chart__summary']}>{t('statistics.table')}</summary>
        <table className={styles['products-chart__table']}>
          <thead>
            <tr>
              <th scope="col">{t('statistics.type')}</th>
              {PRODUCT_STATUSES.map((status) => (
                <th key={status} scope="col">
                  {t(`common.status.${status}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.type}>
                <th scope="row">{row.label}</th>
                {PRODUCT_STATUSES.map((status) => (
                  <td key={status}>{row[status]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
