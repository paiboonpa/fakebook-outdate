import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import NavBar from './components/navbar/NavBar';
import PrivateRoute from './components/routes/PrivateRoute';
import { connect } from 'react-redux';
import LoginPage from './pages/authentication/Login';

const { Header, Content } = Layout;

function App({ user }) {
  const { role } = user;
  console.log(role);
  return (
    <div className="App">
      <Layout>
        <Header style={{ height: 'max-content', lineHeight: '0' }}>
          <NavBar />
        </Header>
        <Content style={{ height: '95vh' }}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/*" element={<PrivateRoute role={role} />} />
          </Routes>
        </Content>
      </Layout>
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToProps)(App);
