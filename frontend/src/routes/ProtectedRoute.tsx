import { Navigate, Outlet } from 'react-router';
import type { User } from '../graphql/users';

const ProtectedRoute = ({ user }: { user: User | null }) => {
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}

export default ProtectedRoute;
