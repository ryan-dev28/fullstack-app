import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing/react';
import { describe, expect, it, vi } from 'vitest';
import UserProfile from './UserProfile';
import { GET_USER } from '../graphql/users';

const mocks = [{
    request: { query: GET_USER, variables: { id: '1' } },
    result: {
        data: {
            user: {
                __typename: 'User',
                _id: '1',
                firstName: 'Juan',
                lastName: 'Dela Cruz',
                email: 'juan@example.com',
                createdAt: '2026-12-01T00:00:00.000Z',
                updatedAt: '2026-12-02T00:00:00.000Z',
            },
        },
    },
}];

describe('UserProfile', () => {
    it('shows the user details and initials', async () => {
        render(<MockedProvider mocks={mocks}>
            <UserProfile userId="1" onEdit={vi.fn()} onChangePassword={vi.fn()} onLogout={vi.fn()} />
        </MockedProvider>);

        expect(await screen.findByText('Juan Dela Cruz')).toBeInTheDocument();
        expect(screen.getByText('JD')).toBeInTheDocument();
        expect(screen.getByText('juan@example.com')).toBeInTheDocument();
    });

    it('calls the action handlers when the buttons are clicked', async () => {
        const onEdit = vi.fn();
        const onChangePassword = vi.fn();
        const onLogout = vi.fn();

        render(<MockedProvider mocks={mocks}>
            <UserProfile userId="1" onEdit={onEdit} onChangePassword={onChangePassword} onLogout={onLogout} />
        </MockedProvider>);

        await userEvent.click(await screen.findByRole('button', { name: 'Edit profile' }));
        await userEvent.click(screen.getByRole('button', { name: 'Change password' }));
        await userEvent.click(screen.getByRole('button', { name: 'Logout' }));

        expect(onEdit).toHaveBeenCalled();
        expect(onChangePassword).toHaveBeenCalled();
        expect(onLogout).toHaveBeenCalled();
    });
});
