import { fireEvent, screen, waitFor } from '@testing-library/react';

import { renderWithIntl } from '@/test/renderWithIntl';

import Login from './Login';

const mockLogin = jest.fn();
const mockReplace = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ replace: mockReplace, refresh: jest.fn() }),
}));

jest.mock('@/store/api', () => ({
  useLoginMutation: () => [mockLogin, { isLoading: false }],
}));

jest.mock('@/i18n/actions', () => ({
  setLocale: jest.fn(),
}));

function fillAndSubmit(email: string, password: string) {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } });
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
}

describe('Login', () => {
  beforeEach(() => {
    mockLogin.mockReset();
    mockReplace.mockReset();
  });

  it('shows errors for empty fields and does not send the form', async () => {
    renderWithIntl(<Login redirectTo="/orders" />);

    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findAllByText('Fill in this field')).toHaveLength(2);
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('shows an error for a wrong email', async () => {
    renderWithIntl(<Login redirectTo="/orders" />);

    fillAndSubmit('manager', 'Inventory2026');

    expect(await screen.findByText('Enter a valid email')).toBeInTheDocument();
  });

  it('sends the form and opens the return page', async () => {
    mockLogin.mockReturnValue({ unwrap: () => Promise.resolve({ id: 1 }) });
    renderWithIntl(<Login redirectTo="/products" />);

    fillAndSubmit('manager@inventory.test', 'Inventory2026');

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/products'));
    expect(mockLogin).toHaveBeenCalledWith({ email: 'manager@inventory.test', password: 'Inventory2026' });
  });

  it('shows the server error for wrong credentials', async () => {
    mockLogin.mockReturnValue({
      unwrap: () => Promise.reject({ status: 401, data: { errors: { password: 'invalidCredentials' } } }),
    });
    renderWithIntl(<Login redirectTo="/orders" />);

    fillAndSubmit('manager@inventory.test', 'wrong');

    expect(await screen.findByText('Wrong email or password')).toBeInTheDocument();
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
