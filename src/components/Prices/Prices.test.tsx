import { screen } from '@testing-library/react';

import { renderWithIntl } from '@/test/renderWithIntl';

import Prices from './Prices';

const prices = [
  { value: 2500, symbol: 'USD', isDefault: 0 },
  { value: 110000.5, symbol: 'UAH', isDefault: 1 },
] as const;

describe('Prices', () => {
  it('shows the extra and the main price', () => {
    renderWithIntl(<Prices prices={[...prices]} />);

    expect(screen.getByText('2,500 $')).toBeInTheDocument();
    expect(screen.getByText(/110,000\.5/)).toBeInTheDocument();
    expect(screen.getByText('UAH')).toBeInTheDocument();
  });

  it('formats amounts for the Russian locale', () => {
    renderWithIntl(<Prices prices={[...prices]} />, 'ru');

    expect(screen.getByText(/^2\s500 \$$/)).toBeInTheDocument();
  });
});
