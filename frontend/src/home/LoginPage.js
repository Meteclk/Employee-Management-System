import React from 'react';
import TechCorpLogo from '../TechCorp.png';

const LoginPage = ({
    error,
    loginForm,
    handleLogin,
    handleInputChange,
    loading
}) => {
    return (
        <div className="App login-bg-animated">
            <div className="login-bg-waves">
                <div className="wave wave1"></div>
                <div className="wave wave2"></div>
                <div className="wave wave3"></div>
            </div>
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <h1 className="login-logo-title">
                            <img
                                src={TechCorpLogo}
                                alt="TechCorp logo"
                                className="brand-logo"
                                loading="eager"
                                decoding="async"
                            />
                            <span>TechCorp</span>
                        </h1>
                        <h2>Çalışan Yönetim Sistemi</h2>
                        <p>Sisteme giriş yapmak için kullanıcı bilgilerinizi girin</p>
                    </div>
                    <form onSubmit={handleLogin} className="login-form">
                        {error && (
                            <div style={{
                                color: '#dc3545',
                                backgroundColor: '#f8d7da',
                                border: '1px solid #f5c6cb',
                                borderRadius: '4px',
                                padding: '10px',
                                marginBottom: '15px',
                                fontSize: '14px'
                            }}>
                                {error}
                            </div>
                        )}
                        <div className="form-group">
                            <label>Kullanıcı Adı</label>
                            <input
                                type="text"
                                name="username"
                                value={loginForm.username}
                                onChange={handleInputChange}
                                className="form-input"
                                placeholder="Kullanıcı adınızı girin"
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Şifre</label>
                            <input
                                type="password"
                                name="password"
                                value={loginForm.password}
                                onChange={handleInputChange}
                                className="form-input"
                                placeholder="Şifrenizi girin"
                                required
                                disabled={loading}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
                            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                        </button>
                    </form>
                    <div className="login-demo">
                        <h4 style={{ color: '#6c757d', marginBottom: '15px' }}>🔐Kullanıcılar</h4>
                        <div style={{ fontSize: '14px', color: '#6c757d', lineHeight: '1.6' }}>
                            <div><strong>Yönetici:</strong> admin / admin123</div>
                            <div><strong>Müdür:</strong> manager / manager123</div>
                            <div><strong>Çalışan:</strong> mehmet.kaya / mehmet123</div>
                            <div><strong>Çalışan:</strong> ahmet.yilmaz / ahmet123</div>
                            <div><strong>Çalışan:</strong> fatma.sahin / fatma123</div>
                            <div><strong>Çalışan:</strong> arda.kalay / arda123</div>


                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default LoginPage;
