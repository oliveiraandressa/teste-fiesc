import { render, screen } from '@testing-library/react';
import MainLayout from './MainLayout';

jest.mock('../components/layout/Sidebar', () => ({
  __esModule: true,
  default: (props) => (
    <div
      data-testid="sidebar"
      data-onadd={props.onAddTicket ? 'true' : 'false'}
    />
  )
}));

test('renderiza Sidebar e children', () => {
  const onAdd = jest.fn();
  render(
    <MainLayout onAddTicket={onAdd}>
      <div data-testid="child">conteúdo</div>
    </MainLayout>
  );

  expect(screen.getByTestId('sidebar')).toBeInTheDocument();
  expect(screen.getByTestId('child')).toBeInTheDocument();
});

test('passa onAddTicket para Sidebar', () => {
  const onAdd = jest.fn();
  render(
    <MainLayout onAddTicket={onAdd}>
      <div>conteúdo</div>
    </MainLayout>
  );

  expect(screen.getByTestId('sidebar')).toHaveAttribute('data-onadd', 'true');
});