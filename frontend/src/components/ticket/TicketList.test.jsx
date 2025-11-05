import React from 'react';
import { render, screen } from '@testing-library/react';
import TicketList from './TicketList';

// mock TicketCard para isolar os testes do TicketList
jest.mock('./TicketCard', () => ({
  __esModule: true,
  default: (props) => (
    <div data-testid="ticket-card" data-id={props.id}>
      {props.titulo}
    </div>
  )
}));

// mock do import de imagens (caso seja um módulo que exporta emptyBox)
jest.mock('../../../public/images', () => ({
  __esModule: true,
  emptyBox: 'empty.svg'
}));

describe('TicketList', () => {
  it('mostra caixa vazia e texto para tickets pendentes quando lista vazia', () => {
    render(<TicketList tickets={[]} type="pending" />);

    expect(screen.getByAltText(/caixa vazia/i)).toBeInTheDocument();
    expect(screen.getByText(/Nenhum ticket pendente/i)).toBeInTheDocument();
    expect(screen.getByText(/Crie novos tickets para começar/i)).toBeInTheDocument();
  });

  it('mostra caixa vazia e texto para classificados quando lista vazia', () => {
    render(<TicketList tickets={[]} type="classified" />);

    expect(screen.getByAltText(/caixa vazia/i)).toBeInTheDocument();
    expect(screen.getByText(/Nenhum ticket classificado/i)).toBeInTheDocument();
    expect(screen.getByText(/Clique em 'Processar Fila Pendente' para começar/i)).toBeInTheDocument();
  });

  it('renderiza um TicketCard para cada ticket fornecido', () => {
    const tickets = [
      { id: 1, titulo: 'T1' },
      { id: 2, titulo: 'T2' },
      { id: 3, titulo: 'T3' }
    ];

    render(<TicketList tickets={tickets} type="pending" />);

    const cards = screen.getAllByTestId('ticket-card');
    expect(cards).toHaveLength(3);
    expect(screen.getByText('T1')).toBeInTheDocument();
    expect(screen.getByText('T2')).toBeInTheDocument();
    expect(screen.getByText('T3')).toBeInTheDocument();
  });
});