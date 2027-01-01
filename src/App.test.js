import { render, screen } from '@testing-library/react';

jest.mock(
  'react-router-dom',
  () => {
    const React = require('react');

    return {
      HashRouter: ({ children }) => React.createElement(React.Fragment, null, children),
      Routes: ({ children }) => React.Children.toArray(children)[0],
      Route: ({ element }) => element,
    };
  },
  { virtual: true }
);

test('renders resume-aligned portfolio content', () => {
  const App = require('./App').default;

  render(<App />);

  expect(screen.getByRole('heading', { name: /milad mehri/i })).toBeInTheDocument();
  expect(screen.getAllByText(/amazon/i).length).toBeGreaterThan(0);
  expect(screen.getByRole('link', { name: /view resume/i })).toHaveAttribute(
    'href',
    '/MiladMehriResume.pdf'
  );
});
