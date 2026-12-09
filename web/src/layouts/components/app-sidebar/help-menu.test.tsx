import { fireEvent, render, screen } from '@testing-library/react';
import { HelpMenu } from './help-menu';

const mockFetchSystemVersion = jest.fn();

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock('@/hooks/use-user-setting-request', () => ({
  useFetchSystemVersion: () => ({
    version: 'v1.1.0',
    fetchSystemVersion: mockFetchSystemVersion,
  }),
}));

describe('HelpMenu', () => {
  it('shows the deployment version without upstream navigation links', () => {
    render(<HelpMenu />);

    expect(mockFetchSystemVersion).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(screen.getByRole('button', { name: 'sidebar.version' }), {
      key: 'ArrowDown',
    });

    expect(screen.getByText('v1.1.0')).toBeInTheDocument();
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});
