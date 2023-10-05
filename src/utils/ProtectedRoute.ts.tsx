import { useAppSelector } from "@/app/hooks";
import { Navigate, Outlet, useLocation, } from "react-router-dom";
const ProtectedRoute = ({ children, redirectPath = "/" }) => {
    const access_token = useAppSelector(state => state.auth.access_token)
    const location = useLocation();


    if (!access_token) {
        return <Navigate to={redirectPath} replace state={{
            redirectTo: location
        }} />;
    }

    return children ? children : <Outlet />;
};

export default ProtectedRoute;
