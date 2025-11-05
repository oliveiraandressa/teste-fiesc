import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Dashboard from './Dashboard';

// Mock TicketList para isolar testes e expor props via data attributes
jest.mock('./../ticket/TicketList', () => ({
  __esModule: true,
  default: (props) => (
    <div
      data-testid={`ticketlist-${props.type}`}
      data-count={props.tickets?.length ?? 0}
      data-type={props.type}
    />
  )
}));

// Mock das imagens usadas pelo componente
jest.mock('../../../public/images', () => ({
  __esModule: true,
  play: 'play.svg'
}));

describe('Dashboard', () => {
  it('renderiza título, descrição e ícone de play', () => {
    render(<Dashboard pending={[]} classified={[]} onProcess={() => {}} />);

    expect(screen.getByRole('heading', { name: /Dashboard de Triagem/i })).toBeInTheDocument();
    expect(screen.getByText(/Crie e processe tickets para priorização automática/i)).toBeInTheDocument();
    expect(screen.getByAltText(/ícone de play/i)).toBeInTheDocument();
  });

  it('passa as listas corretas para os TicketList e chama onProcess ao clicar no botão', async () => {
    const onProcess = jest.fn();
    const pending = [{ id: 1 }, { id: 2 }];
    const classified = [{ id: 3 }];

    render(<Dashboard pending={pending} classified={classified} onProcess={onProcess} />);

    const pendingList = screen.getByTestId('ticketlist-pending');
    const classifiedList = screen.getByTestId('ticketlist-classified');

    expect(pendingList).toHaveAttribute('data-count', '2');
    expect(pendingList).toHaveAttribute('data-type', 'pending');

    expect(classifiedList).toHaveAttribute('data-count', '1');
    expect(classifiedList).toHaveAttribute('data-type', 'classified');

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /Processar Fila Pendente/i }));

    expect(onProcess).toHaveBeenCalled();
  });
});