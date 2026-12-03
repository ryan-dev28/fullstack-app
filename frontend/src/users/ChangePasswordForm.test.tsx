import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedProvider } from '@apollo/client/testing/react';
import { describe, expect, it, vi } from 'vitest';
import ChangePasswordForm from './ChangePasswordForm';
import { CHANGE_PASSWORD } from '../graphql/users';

async function fillForm(newPassword: string, confirmPassword: string) {
    await userEvent.type(screen.getByLabelText('Current password'), 'password123');
    await userEvent.type(screen.getByLabelText('New password'), newPassword);
    await userEvent.type(screen.getByLabelText('Confirm new password'), confirmPassword);
    await userEvent.click(screen.getByRole('button', { name: 'Update password' }));
}

describe('ChangePasswordForm', () => {
    it('shows an error when the new passwords do not match', async () => {
        render(<MockedProvider mocks={[]}><ChangePasswordForm userId="1" onCancel={vi.fn()} /></MockedProvider>);
        await fillForm('newpassword123', 'different123');

        expect(screen.getByText('New password and confirm password do not match')).toBeInTheDocument();
    });

    it('shows a success message after changing the password', async () => {
        const mocks = [{
            request: {
                query: CHANGE_PASSWORD,
                variables: { id: '1', input: { currentPassword: 'password123', newPassword: 'newpassword123' } },
            },
            result: { data: { changePassword: { __typename: 'User', _id: '1' } } },
        }];

        render(<MockedProvider mocks={mocks}><ChangePasswordForm userId="1" onCancel={vi.fn()} /></MockedProvider>);
        await fillForm('newpassword123', 'newpassword123');

        expect(await screen.findByText('Password updated successfully.')).toBeInTheDocument();
    });
});
