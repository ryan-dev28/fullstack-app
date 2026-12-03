import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useMutation } from '@apollo/client/react';
import { CREATE_USER } from '../graphql/users';

const UserRegistrationForm = () => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [createUser, { loading }] = useMutation(CREATE_USER);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        setSuccess(false);

        try {
            await createUser({ variables: { input: formData } });
            setFormData({ firstName: '', lastName: '', email: '', password: '' });
            setSuccess(true);
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong');
        }
    }

    return <>
        <h1>User Registration</h1>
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
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </label>
            <label>
                Password
                <input type="password" name="password" value={formData.password} onChange={handleChange} required />
            </label>

            {error && <p className="error">{error}</p>}
            {success && <p className="success">Registration successful. You can now login.</p>}

            <button type="submit" disabled={loading}>
                {loading ? 'Registering...' : 'Register'}
            </button>
        </form>
    </>
}

export default UserRegistrationForm;
