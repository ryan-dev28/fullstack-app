import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing/react';
import { describe, expect, it, vi } from 'vitest';
import LoginForm from './LoginForm';
import { LOGIN } from '../graphql/users';

const user = { __typename: 'User', _id: '1', firstName: 'Juan', lastName: 'Dela Cruz', email: 'juan@example.com' };

describe('LoginForm', () => {
    it('calls onLogin with the user after a successful login', async () => {
        const onLogin = vi.fn();
        const mocks = [{
            request: { query: LOGIN, variables: { input: { email: 'juan@example.com', password: 'password123' } } },
            result: { data: { login: user } },
        }];

        render(<MockedProvider mocks={mocks}><LoginForm onLogin={onLogin} /></MockedProvider>);

        await userEvent.type(screen.getByLabelText('Email'), 'juan@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'password123');
        await userEvent.click(screen.getByRole('button', { name: 'Login' }));

        await vi.waitFor(() => expect(onLogin).toHaveBeenCalledWith(user));
    });

    it('shows the error message when login fails', async () => {
        const onLogin = vi.fn();
        const mocks = [{
            request: { query: LOGIN, variables: { input: { email: 'juan@example.com', password: 'wrong' } } },
            result: { errors: [{ message: 'Invalid email or password' }] },
        }];

        render(<MockedProvider mocks={mocks}><LoginForm onLogin={onLogin} /></MockedProvider>);

        await userEvent.type(screen.getByLabelText('Email'), 'juan@example.com');
        await userEvent.type(screen.getByLabelText('Password'), 'wrong');
        await userEvent.click(screen.getByRole('button', { name: 'Login' }));

        expect(await screen.findByText('Invalid email or password')).toBeInTheDocument();
        expect(onLogin).not.toHaveBeenCalled();
    });
});
