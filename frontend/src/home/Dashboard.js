import React from 'react';
import TechCorpLogo from '../TechCorp.png';

const Dashboard = ({
    employees,
    loading,
    error,
    currentUser,
    showAddEmployeeForm,
    newEmployee,
    handleAddEmployee,
    handleNewEmployeeChange,
    toggleAddEmployeeForm,
    handleDeleteEmployee,
    loadEmployees,
    checkExpiredLeaves
}) => {
    return (
        <>

            <section className="dashboard-header">
                <div className="container">
                    <h1 className="dashboard-title">
                        <img
                            src={TechCorpLogo}
                            alt="TechCorp logo"
                            className="brand-logo"
                            loading="eager"
                            decoding="async"
                        />
                        <span>Çalışan Yönetim Sistemi</span>
                    </h1>
                    <p>Modern ve güvenli şirket verilerine erişim merkeziniz</p>

                </div>
            </section>


            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">👥</div>
                            <div className="stat-content">
                                <h3>{employees.length}</h3>
                                <p>Toplam Çalışan</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🏢</div>
                            <div className="stat-content">
                                <h3>5</h3>
                                <p>Aktif Departman</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📊</div>
                            <div className="stat-content">
                                <h3>42</h3>
                                <p>Devam Eden Proje</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">💼</div>
                            <div className="stat-content">
                                <h3>{employees.filter(e => e.status === 'Aktif').length}</h3>
                                <p>Aktif Çalışan</p>
                            </div>
                        </div>
                    </div>

                    {currentUser.role === 'Yönetici' && (
                        <div style={{ textAlign: 'center', marginTop: '32px' }}>
                            <button
                                onClick={async () => {
                                    await checkExpiredLeaves();
                                }}
                                className="btn btn-primary"
                                disabled={loading}
                                style={{
                                    padding: '14px 28px',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                }}
                            >
                                {loading ? '⏳ Kontrol ediliyor...' : '🔄 İzin Sürelerini Kontrol Et'}
                            </button>
                        </div>
                    )}
                </div>
            </section>


            <section className="employees-section">
                <div className="container">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '32px',
                        flexWrap: 'wrap',
                        gap: '16px'
                    }}>
                        <h2 className="section-title">👨‍💼 Çalışan Kadrosu</h2>
                        {currentUser.role === 'Yönetici' && (
                            <button
                                onClick={toggleAddEmployeeForm}
                                className="btn btn-primary"
                                style={{
                                    fontSize: '16px',
                                    fontWeight: '600',
                                }}
                            >
                                ➕ Yeni Çalışan Ekle
                            </button>
                        )}
                    </div>

                    {error && (
                        <div style={{
                            color: '#ef4444',
                            background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                            border: '1px solid #fecaca',
                            borderRadius: '12px',
                            padding: '20px',
                            marginBottom: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}>
                            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                            <span style={{ flex: 1 }}>{error}</span>
                            <button
                                onClick={loadEmployees}
                                style={{
                                    padding: '8px 16px',
                                    border: '2px solid #ef4444',
                                    background: 'transparent',
                                    color: '#ef4444',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: '600'
                                }}
                            >
                                🔄 Tekrar Dene
                            </button>
                        </div>
                    )}


                    {showAddEmployeeForm && (
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            borderRadius: '20px',
                            padding: '32px',
                            marginBottom: '32px',
                            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                        }}>
                            <h3 style={{
                                marginBottom: '24px',
                                color: '#1a202c',
                                fontSize: '1.5rem',
                                fontWeight: '700',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                            }}>
                                ✨ Yeni Çalışan Ekleme Formu
                            </h3>
                            <form onSubmit={handleAddEmployee}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                    gap: '20px',
                                    marginBottom: '20px'
                                }}>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            👤 Ad Soyad *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={newEmployee.name}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                            placeholder="Örn: Ahmet Yılmaz"
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            💼 Pozisyon *
                                        </label>
                                        <input
                                            type="text"
                                            name="position"
                                            value={newEmployee.position}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                            placeholder="Örn: Frontend Developer"
                                            required
                                        />
                                    </div>
                                </div>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                    gap: '20px',
                                    marginBottom: '20px'
                                }}>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            🏢 Departman *
                                        </label>
                                        <select
                                            name="department"
                                            value={newEmployee.department}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                            required
                                        >
                                            <option value="Yazılım">💻 Yazılım</option>
                                            <option value="Tasarım">🎨 Tasarım</option>
                                            <option value="Pazarlama">📈 Pazarlama</option>
                                            <option value="Yönetim">👨‍💼 Yönetim</option>
                                            <option value="İnsan Kaynakları">👥 İnsan Kaynakları</option>
                                            <option value="Satış">💰 Satış</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            📧 E-mail *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={newEmployee.email}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                            placeholder="Örn: ahmet@techcorp.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                    gap: '20px',
                                    marginBottom: '32px'
                                }}>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            📱 Telefon
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={newEmployee.phone}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                            placeholder="+90 532 123 45 67"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            🎭 Avatar
                                        </label>
                                        <select
                                            name="avatar"
                                            value={newEmployee.avatar}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                        >
                                            <option value="👨‍💻">👨‍💻 Erkek Geliştirici</option>
                                            <option value="👩‍💻">👩‍💻 Kadın Geliştirici</option>
                                            <option value="👨‍🎓">👨‍🎓 Erkek Stajyer</option>
                                            <option value="👩‍🎓">👩‍🎓 Kadın Stajyer</option>
                                            <option value="👨‍💼">👨‍💼 Erkek Çalışan</option>
                                            <option value="👩‍💼">👩‍💼 Kadın Çalışan</option>
                                            <option value="👨‍🎨">👨‍🎨 Erkek Tasarımcı</option>
                                            <option value="👩‍🎨">👩‍🎨 Kadın Tasarımcı</option>
                                            <option value="👨‍🔧">👨‍🔧 DevOps</option>
                                            <option value="👨‍🎯">👨‍🎯 Pazarlama (E)</option>
                                            <option value="👩‍🎯">👩‍🎯 Pazarlama (K)</option>
                                            <option value="👨‍💼">👨‍💼 Yönetici</option>
                                            <option value="👩‍💼">👩‍💼 Yönetici</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label style={{
                                            display: 'block',
                                            marginBottom: '8px',
                                            fontWeight: '600',
                                            color: '#374151'
                                        }}>
                                            📊 Durum
                                        </label>
                                        <select
                                            name="status"
                                            value={newEmployee.status}
                                            onChange={handleNewEmployeeChange}
                                            className="form-input"
                                        >
                                            <option value="Aktif">✅ Aktif</option>
                                            <option value="İzinli">🏖️ İzinli</option>
                                            <option value="Pasif">⏸️ Pasif</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                        style={{
                                            fontSize: '16px',
                                            fontWeight: '600',
                                        }}
                                    >
                                        {loading ? '⏳ Ekleniyor...' : '✅ Çalışanı Ekle'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={toggleAddEmployeeForm}
                                        className="btn btn-secondary"
                                        style={{
                                            fontSize: '16px',
                                            fontWeight: '600',
                                        }}
                                    >
                                        ❌ İptal
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {loading ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '60px',
                            fontSize: '18px',
                            color: '#64748b',
                            background: 'rgba(255, 255, 255, 0.9)',
                            borderRadius: '20px',
                            backdropFilter: 'blur(20px)'
                        }}>
                            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>⏳</div>
                            Çalışan verileri yükleniyor...
                        </div>
                    ) : (
                        <div className="employees-table">
                            <div className="table-header">
                                <div className="table-row">
                                    <div className="table-cell">Avatar</div>
                                    <div className="table-cell">Ad Soyad</div>
                                    <div className="table-cell">Pozisyon</div>
                                    <div className="table-cell">Departman</div>
                                    <div className="table-cell">E-mail</div>
                                    <div className="table-cell">Telefon</div>
                                    <div className="table-cell">Durum</div>
                                    <div className="table-cell">İşlemler</div>
                                </div>
                            </div>
                            <div className="table-body">
                                {employees.map((employee) => (
                                    <div key={employee.id} className="table-row">
                                        <div className="table-cell">
                                            <div className="employee-avatar">{employee.avatar}</div>
                                        </div>
                                        <div className="table-cell" style={{ fontWeight: '600', color: '#1a202c' }}>
                                            {employee.name}
                                        </div>
                                        <div className="table-cell">{employee.position}</div>
                                        <div className="table-cell">{employee.department}</div>
                                        <div className="table-cell" style={{ fontSize: '0.9rem' }}>
                                            {employee.email}
                                        </div>
                                        <div className="table-cell" style={{ fontSize: '0.9rem' }}>
                                            {employee.phone}</div>
                                        <div className="table-cell">
                                            <span className={`status ${employee.status === 'Aktif' ? 'active' : 'inactive'}`}>
                                                {employee.status}
                                            </span>
                                        </div>
                                        <div className="table-cell">
                                            {(currentUser.role === 'Yönetici' || currentUser.role === 'Müdür') ? (
                                                <button
                                                    onClick={() => handleDeleteEmployee(employee.id, employee.name)}
                                                    disabled={loading}
                                                    className="delete-btn-modern"
                                                    title={`${employee.name} adlı çalışanı sil`}
                                                >
                                                    <svg
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    >
                                                        <polyline points="3,6 5,6 21,6"></polyline>
                                                        <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                                                        <line x1="10" y1="11" x2="10" y2="17"></line>
                                                        <line x1="14" y1="11" x2="14" y2="17"></line>
                                                    </svg>
                                                    <span className="delete-text">Sil</span>
                                                </button>
                                            ) : (
                                                <span className="no-permission">
                                                    <svg
                                                        width="16"
                                                        height="16"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                    >
                                                        <circle cx="12" cy="12" r="10"></circle>
                                                        <line x1="15" y1="9" x2="9" y2="15"></line>
                                                        <line x1="9" y1="9" x2="15" y2="15"></line>
                                                    </svg>
                                                    Yetki Yok
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>


            <section className="company-data">
                <div className="container">
                    <h2 className="section-title">📊 Şirket Analytics</h2>
                    <div className="data-grid">
                        <div className="data-card">
                            <h3>📈 Departman Dağılımı</h3>
                            <div className="chart-placeholder">
                                <div className="bar" style={{ height: '80%' }}>
                                    <span>Yazılım (45%)</span>
                                </div>
                                <div className="bar" style={{ height: '60%' }}>
                                    <span>Pazarlama (30%)</span>
                                </div>
                                <div className="bar" style={{ height: '40%' }}>
                                    <span>Tasarım (15%)</span>
                                </div>
                                <div className="bar" style={{ height: '20%' }}>
                                    <span>Yönetim (10%)</span>
                                </div>
                            </div>
                        </div>

                        <div className="data-card">
                            <h3>🎯 Aylık Performans</h3>
                            <div className="performance-metrics">
                                <div className="metric">
                                    <span className="metric-label">Tamamlanan Projeler</span>
                                    <span className="metric-value">12</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-label">Devam Eden Projeler</span>
                                    <span className="metric-value">8</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-label">Müşteri Memnuniyeti</span>
                                    <span className="metric-value">94%</span>
                                </div>
                                <div className="metric">
                                    <span className="metric-label">Zamanında Teslimat</span>
                                    <span className="metric-value">98%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="contact">
                <div className="container">
                    <h2 className="section-title">📞 İletişim Bilgileri</h2>
                    <div className="contact-content">
                        <div className="contact-info">
                            <h3>🤝 Ekibimizle İletişime Geçin</h3>
                            <p>Çalışanlarımız ve ekibimiz hakkında daha fazla bilgi almak için bizimle iletişime geçebilirsiniz.</p>
                            <div className="contact-items">
                                <div className="contact-item">
                                    <span className="contact-icon">📧</span>
                                    <span>info@techcorp.com</span>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📱</span>
                                    <span>+90 212 555 12 34</span>
                                </div>
                                <div className="contact-item">
                                    <span className="contact-icon">📍</span>
                                    <span>İstanbul, Türkiye</span>
                                </div>
                            </div>
                        </div>
                        <form className="contact-form">
                            <div className="form-group">
                                <input type="text" placeholder="👤 Adınız" className="form-input" />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="📧 E-mail Adresiniz" className="form-input" />
                            </div>
                            <div className="form-group">
                                <textarea placeholder="💬 Mesajınız" rows="5" className="form-input"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                🚀 Gönder
                            </button>
                        </form>
                    </div>
                </div>
            </section>


            <footer className="footer">
                <div className="container">
                    <p>© 2025 TechCorp Ekibi. Tüm hakları saklıdır. 🚀</p>
                    <p>İletişim: info@techcorp.com | Telefon: +90 212 555 12 34</p>
                    <p>İstanbul, Türkiye</p>
                </div>
            </footer>

        </>
    );
};

export default Dashboard;
