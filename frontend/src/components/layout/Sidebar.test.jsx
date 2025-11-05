import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sidebar from './Sidebar';

jest.mock('./Logo', () => ({
  __esModule: true,
  default: () => <div data-testid="mock-logo" />
}));

// TicketForm mock: render a button that calls onAddTicket when clicked
jest.mock('./TicketForm', () => ({
  __esModule: true,
  default: (props) => (
    <button
      data-testid="mock-ticketform-btn"
      onClick={() => props.onAddTicket?.({ titulo: 'teste' })}
    >
      add
    </button>
  )
}));

describe('Sidebar', () => {
  afterEach(() => {
    // cleanup any bootstrap mock we set
    delete window.bootstrap;
    jest.restoreAllMocks();
  });

  it('renderiza botão toggle, aside e offcanvas e inclui Logo e TicketForm', () => {
    render(<Sidebar onAddTicket={() => {}} />);

    // toggle button for mobile
    expect(screen.getByRole('button', { name: /Mostrar o formulário de criação de ticket/i })).toBeInTheDocument();

    // Logo present (mock) — pode haver múltiplas instâncias, verifique pelo menos uma
    const logos = screen.getAllByTestId('mock-logo');
    expect(logos.length).toBeGreaterThanOrEqual(1);

    // TicketForm is rendered both in aside and in offcanvas -> two mock buttons
    const forms = screen.getAllByTestId('mock-ticketform-btn');
    expect(forms.length).toBeGreaterThanOrEqual(2);

    // offcanvas element exists with expected id
    expect(document.getElementById('sidebarOffcanvas')).toBeInTheDocument();
  });

  it('ao adicionar ticket chama onAddTicket passado e tenta esconder o offcanvas via bootstrap', async () => {
    const onAddSpy = jest.fn();

    // mock bootstrap Offcanvas: getInstance returns null so new Offcanvas(el) will be used
    const hideSpy = jest.fn();
    class MockOffcanvas {
      static getInstance() {
        return null;
      }
      constructor(el) {
        this.el = el;
      }
      hide() {
        hideSpy();
      }
    }
    window.bootstrap = { Offcanvas: MockOffcanvas };

    render(<Sidebar onAddTicket={onAddSpy} />);

    const user = userEvent.setup();
    // click the TicketForm button inside the offcanvas (there are two; click any)
    const btn = screen.getAllByTestId('mock-ticketform-btn')[0];
    await user.click(btn);

    expect(onAddSpy).toHaveBeenCalledWith({ titulo: 'teste' });
    expect(hideSpy).toHaveBeenCalled();
  });

  it('se bootstrap não existe, onAddTicket ainda é chamado e não lança erro', async () => {
    const onAddSpy = jest.fn();
    // ensure no bootstrap present
    delete window.bootstrap;

    render(<Sidebar onAddTicket={onAddSpy} />);

    const user = userEvent.setup();
    const btn = screen.getAllByTestId('mock-ticketform-btn')[0];
    await user.click(btn);

    expect(onAddSpy).toHaveBeenCalledWith({ titulo: 'teste' });
    // nothing to assert for hide (bootstrap absent) but should not throw
  });
});