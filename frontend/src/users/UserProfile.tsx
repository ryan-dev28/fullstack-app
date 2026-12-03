import { useQuery } from '@apollo/client/react';
import { GET_USER, type User } from '../graphql/users';

const UserProfile = ({ userId, onLogout }: { userId: string, onLogout: () => void }) => {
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

    return <>
        {user ? <>
            <h1>Welcome, {user.firstName}!</h1>
            <p>{user.firstName} {user.lastName} ({user.email})</p>
        </> : <p>User not found.</p>}

        <button onClick={onLogout}>Logout</button>
    </>
}

export default UserProfile;
