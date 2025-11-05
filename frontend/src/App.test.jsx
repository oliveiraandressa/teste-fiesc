import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

// mocks
jest.mock('./services/api', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() }
}));
import api from './services/api';

jest.mock('./layouts/MainLayout', () => ({
  __esModule: true,
  default: ({ children, onAddTicket }) => (
    <div>
      <button data-testid="add-btn" onClick={() => onAddTicket({ titulo: 'Novo' })}>add</button>
      {children}
    </div>
  )
}));

jest.mock('./pages/Home', () => ({
  __esModule: true,
  default: ({ pending, classified, onProcess }) => (
    <div>
      <div data-testid="pending-count">{pending?.length ?? 0}</div>
      <div data-testid="classified-count">{classified?.length ?? 0}</div>
      <button data-testid="process-btn" onClick={onProcess}>process</button>
    </div>
  )
}));

import App from './App';

describe('App integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('chama API no mount e passa dados para Home', async () => {
    api.get.mockImplementation((path) => {
      if (path.includes('pendentes')) return Promise.resolve({ data: [{ id: 1 }, { id: 2 }] });
      if (path.includes('classificados')) return Promise.resolve({ data: [{ id: 3 }] });
      return Promise.resolve({ data: [] });
    });

    render(<App />);

    await waitFor(() => expect(screen.getByTestId('pending-count').textContent).toBe('2'));
    expect(screen.getByTestId('classified-count').textContent).toBe('1');
    expect(api.get).toHaveBeenCalled();
  });

  it('addTicket faz POST e atualiza pending', async () => {
    api.get.mockImplementation((path) => {
      if (path.includes('pendentes')) return Promise.resolve({ data: [{ id: 1 }] });
      if (path.includes('classificados')) return Promise.resolve({ data: [] });
      return Promise.resolve({ data: [] });
    });
    api.post.mockResolvedValueOnce({ data: { id: 2, titulo: 'Novo' } });

    render(<App />);

    // espera dados iniciais carregarem
    await waitFor(() => expect(screen.getByTestId('pending-count').textContent).toBe('1'));

    const user = userEvent.setup();
    await user.click(screen.getByTestId('add-btn'));

    await waitFor(() => expect(screen.getByTestId('pending-count').textContent).toBe('2'));
    expect(api.post).toHaveBeenCalledWith('/tickets', { titulo: 'Novo' });
  });

  it('processTickets chama endpoint e move para classificados', async () => {
    api.get.mockImplementation((path) => {
      if (path.includes('pendentes')) return Promise.resolve({ data: [{ id: 1 }] });
      if (path.includes('classificados')) return Promise.resolve({ data: [] });
      if (path.includes('processar')) return Promise.resolve({ data: { tickets: [{ id: 99 }] } });
      return Promise.resolve({ data: [] });
    });

    render(<App />);

    await waitFor(() => expect(screen.getByTestId('pending-count').textContent).toBe('1'));

    const user = userEvent.setup();
    await user.click(screen.getByTestId('process-btn'));

    await waitFor(() => {
      expect(screen.getByTestId('pending-count').textContent).toBe('0');
      expect(screen.getByTestId('classified-count').textContent).toBe('1');
    });
    expect(api.get).toHaveBeenCalledWith('/tickets/processar');
  });
});