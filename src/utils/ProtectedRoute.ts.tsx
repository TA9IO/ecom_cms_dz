import { Navigate, Outlet, useLocation, } from "react-router-dom";
const ProtectedRoute = ({ access_token, children, redirectPath = "/" }) => {
    const location = useLocation();


    if (!access_token) {
        return <Navigate to={redirectPath} replace state={{
            redirectTo: location
        }} />;
    }


    return children ? children : <Outlet />;
};

export default ProtectedRoute;
