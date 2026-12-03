import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing/react';
import { describe, expect, it } from 'vitest';
import UserRegistrationForm from './UserRegistrationForm';
import { CREATE_USER } from '../graphql/users';

const input = { firstName: 'Juan', lastName: 'Dela Cruz', email: 'juan@example.com', password: 'password123' };

async function fillForm() {
    await userEvent.type(screen.getByLabelText('First name'), input.firstName);
    await userEvent.type(screen.getByLabelText('Last name'), input.lastName);
    await userEvent.type(screen.getByLabelText('Email'), input.email);
    await userEvent.type(screen.getByLabelText('Password'), input.password);
    await userEvent.click(screen.getByRole('button', { name: 'Register' }));
}

describe('UserRegistrationForm', () => {
    it('shows a success message and clears the form after registering', async () => {
        const mocks = [{
            request: { query: CREATE_USER, variables: { input } },
            result: { data: { createUser: { __typename: 'User', _id: '1', firstName: 'Juan', lastName: 'Dela Cruz', email: 'juan@example.com' } } },
        }];

        render(<MockedProvider mocks={mocks}><UserRegistrationForm /></MockedProvider>);
        await fillForm();

        expect(await screen.findByText('Registration successful. You can now login.')).toBeInTheDocument();
        expect(screen.getByLabelText('First name')).toHaveValue('');
    });

    it('shows the error message when the email already exists', async () => {
        const mocks = [{
            request: { query: CREATE_USER, variables: { input } },
            result: { errors: [{ message: 'User with this email already exists' }] },
        }];

        render(<MockedProvider mocks={mocks}><UserRegistrationForm /></MockedProvider>);
        await fillForm();

        expect(await screen.findByText('User with this email already exists')).toBeInTheDocument();
    });
});
