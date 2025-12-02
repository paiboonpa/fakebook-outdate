import React, { useEffect, useState } from 'react';
import * as allRoutes from './index';
import rolesConfig from '../../config/roles';
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';

const PrivateRoute = (props) => {
  const [allowedRoutes, setAllowedRoutes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let role = props.role;
    if (role) {
      setAllowedRoutes(rolesConfig[role].routes);
    } else {
      navigate('/login');
    }
  }, [props.role, navigate]);

  return (
    <Routes>
      {allowedRoutes.map((route) => {
        const Component = allRoutes[route.component];
        return <Route exact path={route.url} element={<Component />} key={route.url} />;
      })}
      {props.role === 'guest' ? <Route path="*" element={<Navigate to="/login" />} /> : null}
    </Routes>
  );
};

export default PrivateRoute;
