import { useState } from 'react';
import './LoginPage.css';

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    
    // Dummy credentials
    const dummyCredentials = {
        username: 'dr',
        password: '123'
    };
    
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === dummyCredentials.username && password === dummyCredentials.password) {
            // Login success - redirect or set auth state
            alert('Login Successful! Welcome ');
            // Navigate to booking page
            window.location.href = '/';
        } else {
            alert('Invalid credentials!\nUsername: dr_anusha\nPassword: homeopath123');
        }
    };
    
    return (
        <div className="login-page">
            {/* LEFT - Image Container */}
            <div className="login-left">
                <div className="clinic-info">
                    <h1>Dr's Homoeopathy</h1>
                    <p>"The physician's high and only mission is to restore the sick to health, to cure as it is termed."</p>
                    <span className="author">- John Rose</span>
                </div>
            </div>
            
            {/* RIGHT - Login Form */}
            <div className="login-right">
                <div className="login-form-container">
                    <div className="form-header">
                        <div className="logo">✳️</div>
                        <h2>Dr's<br/><span>Clinic & Hospital</span></h2>
                    </div>
                    
                    <form onSubmit={handleLogin} className="login-form">
                        <div className="input-group">
                            <label>Username</label>
                            <input 
                                type="text" 
                                placeholder="Enter Clinic/Hospital ID"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        
                        <div className="input-group">
                            <label>Password</label>
                            <div className="password-input">
                                <input 
                                    type="password" 
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        
                        <button type="submit" className="login-btn">
                            Login Securely
                        </button>
                    </form>
                    
                    <div className="form-footer">
                        <a href="#" className="forgot-link">Forgot Password?</a>
                        <div className="tech-support">
                            <span>🛠️ Tech Support</span>
                        </div>
                    </div>
                    
                    <div className="copyright">
                        © 2026 Dr's Clinic. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
