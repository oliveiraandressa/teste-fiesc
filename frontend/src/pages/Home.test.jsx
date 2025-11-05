import { render, screen } from '@testing-library/react';
import Home from './Home';

jest.mock('../components/layout/Dashboard', () => ({
  __esModule: true,
  default: (props) => (
    <div
      data-testid="dashboard"
      data-pending={props.pending?.length ?? 0}
      data-classified={props.classified?.length ?? 0}
      data-onprocess={props.onProcess ? 'true' : 'false'}
    />
  )
}));

test('Home passa pending, classified e onProcess para Dashboard', () => {
  const pending = [{ id: 1 }, { id: 2 }];
  const classified = [{ id: 3 }];
  const onProcess = jest.fn();

  render(<Home pending={pending} classified={classified} onProcess={onProcess} />);

  const dash = screen.getByTestId('dashboard');
  expect(dash).toHaveAttribute('data-pending', '2');
  expect(dash).toHaveAttribute('data-classified', '1');
  expect(dash).toHaveAttribute('data-onprocess', 'true');
});