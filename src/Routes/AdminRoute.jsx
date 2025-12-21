import React from 'react';
import useAuthUserRole from '../Components/authUserRole/useAuthUserRole';

const AdminRoute = ({ children }) => {
  const { data, isPending } = useAuthUserRole();
  if (isPending) return <p>loading...</p>;

  const role = data?.data?.role;

  if (role !== "admin") return <Navigate to="/login"></Navigate>;

  return children;
};

export default AdminRoute;