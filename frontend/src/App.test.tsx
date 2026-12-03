import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';

const user = { _id: '1', firstName: 'Ryan', lastName: 'Dela Cruz', email: 'ryan@example.com' };

function renderApp(path: string) {
    render(<MockedProvider mocks={[]}>
        <MemoryRouter initialEntries={[path]}>
            <App />
        </MemoryRouter>
    </MockedProvider>);
}

describe('App routing', () => {
    afterEach(() => {
        localStorage.clear();
    });

    it('redirects to the login page when not logged in', () => {
        renderApp('/profile');

        expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    });

    it('redirects unknown pages to the login page when not logged in', () => {
        renderApp('/some-page');

        expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
    });

    it('navigates to the registration page from the login page', async () => {
        renderApp('/login');

        await userEvent.click(screen.getByRole('link', { name: "Don't have an account? Register" }));

        expect(screen.getByRole('heading', { name: 'User Registration' })).toBeInTheDocument();
    });

    it('redirects to the profile page when already logged in', () => {
        localStorage.setItem('user', JSON.stringify(user));
        renderApp('/login');

        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('opens the edit profile page when logged in', () => {
        localStorage.setItem('user', JSON.stringify(user));
        renderApp('/profile/edit');

        expect(screen.getByRole('heading', { name: 'Edit Profile' })).toBeInTheDocument();
        expect(screen.getByLabelText('First name')).toHaveValue('Ryan');
    });
});
