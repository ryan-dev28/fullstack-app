import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useMutation } from '@apollo/client/react';
import { UPDATE_USER, type User } from '../graphql/users';

const EditProfileForm = ({ user, onSaved, onCancel }: { user: User, onSaved: (user: User) => void, onCancel: () => void }) => {
    const [formData, setFormData] = useState({ firstName: user.firstName, lastName: user.lastName });
    const [error, setError] = useState('');
    const [updateUser, { loading }] = useMutation<{ updateUser: User }>(UPDATE_USER);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');

        try {
            const { data } = await updateUser({ variables: { id: user._id, input: formData } });
            if (data) {
                onSaved(data.updateUser);
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong');
        }
    }

    return <>
        <h1>Edit Profile</h1>
        <form className="form" onSubmit={handleSubmit}>
            <label>
                First name
                <input name="firstName" value={formData.firstName} onChange={handleChange} required />
            </label>
            <label>
                Last name
                <input name="lastName" value={formData.lastName} onChange={handleChange} required />
            </label>
            <label>
                Email
                <input value={user.email} disabled />
            </label>

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
            </button>
            <button type="button" className="link" onClick={onCancel}>Cancel</button>
        </form>
    </>
}

export default EditProfileForm;
