import { screen } from '@testing-library/react';

import { renderWithIntl } from '@/test/renderWithIntl';

import StatusLabel from './StatusLabel';

describe('StatusLabel', () => {
  it('shows the translated status', () => {
    renderWithIntl(<StatusLabel status="available" />);

    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('shows the status in Russian', () => {
    renderWithIntl(<StatusLabel status="repair" />, 'ru');

    expect(screen.getByText('В ремонте')).toBeInTheDocument();
  });
});
