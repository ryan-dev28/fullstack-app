import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { useMutation } from '@apollo/client/react';
import { LOGIN, type User } from '../graphql/users';

const LoginForm = ({ onLogin }: { onLogin: (user: User) => void }) => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [login, { loading }] = useMutation<{ login: User }>(LOGIN);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');

        try {
            const { data } = await login({ variables: { input: formData } });
            if (data) {
                onLogin(data.login);
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong');
        }
    }

    return <>
        <h1>Login</h1>
        <form className="form" onSubmit={handleSubmit}>
            <label>
                Email
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </label>
            <label>
                Password
                <input type="password" name="password" value={formData.password} onChange={handleChange} required />
            </label>

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>
        </form>
    </>
}

export default LoginForm;
