import React from 'react'
import { Row, Col, Form, Input, Button } from 'antd';
import logo from '../../images/logo.png'
import { connect } from 'react-redux'
import { login } from '../../redux/actions/actions'
import { Link } from 'react-router-dom';

class Login extends React.Component {
  formRef = React.createRef(); // Create a ref for the form instance

  // Changed from handleSubmit to onFinish
  // onFinish receives form values directly
  onFinish = async (values) => {
    const formData = new FormData();
    // Use values from onFinish callback instead of document.getElementById
    formData.append('login_username', values.username);
    formData.append('login_password', values.password);
    try {
      const response = await fetch('http://localhost/secure-code/cors2.php', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      })
      alert(await response.text());
    } catch (e) {
      console.error(e);
    }
  };

  render() {
    // getFieldDecorator is no longer used
    // const { getFieldDecorator } = this.props.form;

    return (
      <div>
        <Row type="flex" justify="center" align="middle" style={{ height: '100vh' }}>
          <Col md={8} sm={12} xs={24}>
            <img src={logo} alt="Logo Fakebook" style={{ width: '100%', paddingLeft: '24px', paddingRight: '24px', maxWidth: '400px' }}></img>
          </Col>
          <Col md={8} sm={12} xs={24}>
            {/* Updated Form tag with ref and onFinish. Removed onSubmit */}
            <Form ref={this.formRef} onFinish={this.onFinish} className="login-form" style={{ maxWidth: '400px', width: '100%' }}>
              <Form.Item
                label="Username"
                name="username" // Replaces getFieldDecorator ID
                rules={[       // Replaces getFieldDecorator rules
                  {
                    required: true,
                    message: 'Please input your nickname!'
                  }
                ]}
              >
                <Input /> {/* Input field directly */}
              </Form.Item>
              <Form.Item
                label="Password"
                name="password" // Replaces getFieldDecorator ID
                rules={[       // Replaces getFieldDecorator rules
                  {
                    required: true,
                    message: 'Please input your password!',
                  }
                ]}
              >
                <Input.Password /> {/* Input.Password field directly */}
              </Form.Item>
              <Row>
                <Col span={12}>
                  <Form.Item>
                    <Link to='/signup'>
                      <Button block type="link" >
                        Signup
                      </Button>
                    </Link>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item>
                    <Button block type="primary" htmlType="submit" className="login-form-button">
                      Log in
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row >
      </div >
    )
  }
}

const mapDispatchToProps = {
  login: login
}

// const LoginForm = Form.create({ name: 'login' })(Login); // Removed Form.create
export default connect(null, mapDispatchToProps)(Login) // Export Login directly