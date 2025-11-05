import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TicketCard from './TicketCard';

test('mostra título e badge de urgência', () => {
  render(<TicketCard titulo="Erro X" urgencia_calculada="ALTA" />);
  expect(screen.getByText(/Erro X/i)).toBeInTheDocument();
  expect(screen.getByText(/ALTA/i)).toBeInTheDocument();
});

