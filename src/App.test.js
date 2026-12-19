// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoNFTLaunchpad title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoNFTLaunchpad/i);
    expect(titleElement).toBeInTheDocument();
});
