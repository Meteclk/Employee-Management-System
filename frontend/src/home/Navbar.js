import React from 'react';
import TechCorpLogo from '../TechCorp.png';
import { useNavigate, useLocation } from 'react-router-dom';
import Notifications from './Notifications';
import { formatArrayBuffer } from '@microsoft/signalr/dist/esm/Utils';

const Navbar = ({
    currentUser,
    handleLogout
}) => {
    const navigate = useNavigate();
    const location = useLocation();



    if (!currentUser) {
        return null;
    }


    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <h2 className="nav-logo-title">
                        <img
                            src={TechCorpLogo}
                            alt="TechCorp logo"
                            className="brand-logo"
                            loading="eager"
                            decoding="async"
                        />
                        <span>TechCorp</span>
                    </h2>
                </div>

                <div className="nav-menu">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className={`nav-btn ${isActive('/dashboard') ? 'active' : ''}`}
                        title="Ana kontrol paneli"
                    >
                        📊 Dashboard
                    </button>

                    {currentUser.role === 'Çalışan' && (
                        <button
                            onClick={() => navigate('/leave-request')}
                            className={`nav-btn ${isActive('/leave-request') ? 'active' : ''}`}
                            title="İzin talebi oluştur"
                        >
                            📝 İzin Talebi
                        </button>
                    )}

                    {currentUser.role === 'Yönetici' && (
                        <button
                            onClick={() => navigate('/leave-management')}
                            className={`nav-btn ${isActive('/leave-management') ? 'active' : ''}`}
                            title="İzin taleplerini yönet"
                        >
                            📋 İzin Yönetimi
                        </button>
                    )}

                    <button
                        onClick={() => navigate('/accounting')}
                        className={`nav-btn ${isActive('/accounting') ? 'active' : ''}`}
                        title="Mali işlemler ve raporlar"
                    >
                        💰 Muhasebe
                    </button>
                </div>

                <div className="nav-user">
                    <Notifications currentUser={currentUser} />
                    <span className="user-welcome">
                        👋 {currentUser.name}
                    </span>
                    <button
                        onClick={handleLogout}
                        className="btn-logout"
                        title="Güvenli çıkış yap"
                    >
                        🚪 Çıkış
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
