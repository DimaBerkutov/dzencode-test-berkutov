import { fireEvent, screen } from '@testing-library/react';

import { createProduct } from '@/test/createProduct';
import { renderWithIntl } from '@/test/renderWithIntl';

import ProductRow from './ProductRow';

describe('ProductRow', () => {
  const product = createProduct();

  it('shows the product title, type, serial number and order title', () => {
    renderWithIntl(<ProductRow product={product} orderTitle="Office monitors" isFirst={false} onDelete={jest.fn()} />);

    expect(screen.getByText('IRBY 27" IPS QHD')).toBeInTheDocument();
    expect(screen.getByText('Monitors')).toBeInTheDocument();
    expect(screen.getByText('SN-123456789')).toBeInTheDocument();
    expect(screen.getByText('Office monitors')).toBeInTheDocument();
  });

  it('shows guarantee dates in two formats', () => {
    renderWithIntl(<ProductRow product={product} isFirst={false} onDelete={jest.fn()} />);

    expect(screen.getByText('06 / Apr / 2029')).toBeInTheDocument();
    expect(screen.getAllByText('06 / 04').length).toBeGreaterThanOrEqual(2);
  });

  it('shows a dash when there is no user', () => {
    renderWithIntl(
      <ProductRow
        product={createProduct({ user: null })}
        orderTitle="Office monitors"
        isFirst={false}
        onDelete={jest.fn()}
      />,
    );

    expect(screen.getByText('—')).toBeInTheDocument();
  });

  it('calls onDelete when the trash button is clicked', () => {
    const onDelete = jest.fn();
    renderWithIntl(<ProductRow product={product} isFirst={false} onDelete={onDelete} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete product' }));

    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});
