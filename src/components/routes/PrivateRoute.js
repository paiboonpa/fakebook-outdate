import React, { useEffect, useState } from 'react';
import * as allRoutes from './index';
import rolesConfig from '../../config/roles';
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';

const PrivateRoute = ({ role }) => {
  const [allowedRoutes, setAllowedRoutes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (role) {
      setAllowedRoutes(rolesConfig[role].routes);
    } else {
      navigate('/login');
    }
  }, [role, navigate]);

  return (
    <Routes>
      {allowedRoutes.map((route) => {
        const Component = allRoutes[route.component];
        return <Route key={route.url} path={route.url} element={<Component />} />;
      })}
      {role === 'guest' && <Route path="*" element={<Navigate to="/login" />} />}
    </Routes>
  );
};

export default PrivateRoute;
