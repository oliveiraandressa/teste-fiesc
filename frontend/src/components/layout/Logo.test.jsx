import React from 'react';
import { render, screen } from '@testing-library/react';
import Logo from './Logo';

// Mock das imagens para não depender de assets reais
jest.mock('../../../public/images', () => ({
  __esModule: true,
  funil: 'funil.svg'
}));

describe('Logo', () => {
  it('renderiza ícone, título e subtítulo', () => {
    render(<Logo isMobile={false} />);

    expect(screen.getByAltText(/ícone de funil/i)).toBeInTheDocument();
    expect(screen.getByText(/PriorityFlow/i)).toBeInTheDocument();
    expect(screen.getByText(/Ticket Triage System/i)).toBeInTheDocument();

    // botão de fechar não deve estar presente quando isMobile=false
    expect(screen.queryByLabelText(/Fechar/i)).toBeNull();
  });

  it('mostra botão de fechar quando isMobile=true', () => {
    render(<Logo isMobile={true} />);

    expect(screen.getByLabelText('Fechar')).toBeInTheDocument();
  });
});