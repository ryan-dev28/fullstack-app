import { useQuery } from '@apollo/client/react';
import { GET_USER, type User } from '../graphql/users';

function formatDate(date?: string) {
    if (!date) {
        return '-';
    }
    return new Date(date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

const UserProfile = ({ userId, onEdit, onChangePassword, onLogout }: { userId: string, onEdit: () => void, onChangePassword: () => void, onLogout: () => void }) => {
    const { data, loading, error } = useQuery<{ user: User | null }>(GET_USER, {
        variables: { id: userId },
        fetchPolicy: 'network-only',
    });

    if (loading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p className="error">{error.message}</p>;
    }

    const user = data?.user;

    if (!user) {
        return <>
            <p>User not found.</p>
            <button onClick={onLogout}>Logout</button>
        </>
    }

    const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();

    return <div className="profile-card">
        <div className="avatar">{initials}</div>

        <p className="greeting">Welcome back,</p>
        <h1>{user.firstName} {user.lastName}</h1>
        <p className="profile-email">{user.email}</p>

        <dl className="profile-details">
            <div>
                <dt>Member since</dt>
                <dd>{formatDate(user.createdAt)}</dd>
            </div>
            <div>
                <dt>Last updated</dt>
                <dd>{formatDate(user.updatedAt)}</dd>
            </div>
        </dl>

        <div className="actions">
            <button onClick={onEdit}>Edit profile</button>
            <button onClick={onChangePassword}>Change password</button>
            <button className="secondary" onClick={onLogout}>Logout</button>
        </div>
    </div>
}

export default UserProfile;
