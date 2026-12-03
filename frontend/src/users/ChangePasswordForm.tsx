import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useMutation } from '@apollo/client/react';
import { CHANGE_PASSWORD } from '../graphql/users';

const ChangePasswordForm = ({ userId, onCancel }: { userId: string, onCancel: () => void }) => {
    const [formData, setFormData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [changePassword, { loading }] = useMutation(CHANGE_PASSWORD);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        setSuccess(false);

        if (formData.newPassword !== formData.confirmPassword) {
            setError('New password and confirm password do not match');
            return;
        }

        try {
            await changePassword({
                variables: {
                    id: userId,
                    input: { currentPassword: formData.currentPassword, newPassword: formData.newPassword },
                },
            });
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setSuccess(true);
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong');
        }
    }

    return <>
        <h1>Change Password</h1>
        <form className="form" onSubmit={handleSubmit}>
            <label>
                Current password
                <input type="password" name="currentPassword" value={formData.currentPassword} onChange={handleChange} required />
            </label>
            <label>
                New password
                <input type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} required />
            </label>
            <label>
                Confirm new password
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
            </label>

            {error && <p className="error">{error}</p>}
            {success && <p className="success">Password updated successfully.</p>}

            <button type="submit" disabled={loading}>
                {loading ? 'Updating...' : 'Update password'}
            </button>
            <button type="button" className="link" onClick={onCancel}>Back to profile</button>
        </form>
    </>
}

export default ChangePasswordForm;
