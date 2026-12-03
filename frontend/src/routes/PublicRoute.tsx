import { Navigate, Outlet } from 'react-router';
import type { User } from '../graphql/users';

const PublicRoute = ({ user }: { user: User | null }) => {
    if (user) {
        return <Navigate to="/profile" replace />;
    }
    return <Outlet />;
}

export default PublicRoute;
