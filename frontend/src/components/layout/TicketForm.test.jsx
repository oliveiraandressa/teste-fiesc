import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TicketForm from './TicketForm';

test('submete formulário chamando onAddTicket com os dados e reseta campos', async () => {
  const onAddTicket = jest.fn();
  render(<TicketForm onAddTicket={onAddTicket} />);

  const user = userEvent.setup();
  const titulo = screen.getByLabelText(/Título \*/i);
  const descricao = screen.getByLabelText(/Descrição \*/i);
  const tipo = screen.getByLabelText(/Tipo de Cliente/i);
  const btn = screen.getByRole('button', { name: /Criar Ticket/i });

  await user.type(titulo, 'Problema X');
  await user.type(descricao, 'Descrição detalhada do problema');
  await user.selectOptions(tipo, 'PREMIUM');

  await user.click(btn);

  expect(onAddTicket).toHaveBeenCalledTimes(1);
  expect(onAddTicket).toHaveBeenCalledWith({
    titulo: 'Problema X',
    descricao: 'Descrição detalhada do problema',
    tipo_cliente: 'PREMIUM'
  });

  // após envio, campos devem ser resetados
  expect(titulo).toHaveValue('');
  expect(descricao).toHaveValue('');
  expect(tipo).toHaveValue('GRATUITO');
});

test('não chama onAddTicket quando título ou descrição estiverem vazios', async () => {
  const onAddTicket = jest.fn();
  render(<TicketForm onAddTicket={onAddTicket} />);

  const user = userEvent.setup();
  const titulo = screen.getByLabelText(/Título \*/i);
  const descricao = screen.getByLabelText(/Descrição \*/i);
  const btn = screen.getByRole('button', { name: 'Criar Ticket' });

  // caso 1: título vazio
  await user.clear(titulo);
  await user.type(descricao, 'alguma descrição');
  await user.click(btn);
  expect(onAddTicket).not.toHaveBeenCalled();

  // caso 2: descrição vazia
  await user.type(titulo, 'Tem título');
  await user.clear(descricao);
  await user.click(btn);
  expect(onAddTicket).not.toHaveBeenCalled();
});