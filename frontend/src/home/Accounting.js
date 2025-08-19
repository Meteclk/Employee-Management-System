import React, { useEffect, useMemo, useState } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

const AnimatedNumber = ({ value, duration = 1200, prefix = '₺', fractionDigits = 0 }) => {
    const [display, setDisplay] = useState(0);
    const formatter = useMemo(() => new Intl.NumberFormat('tr-TR', {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits
    }), [fractionDigits]);

    useEffect(() => {
        let raf;
        const start = performance.now();
        const startVal = 0;
        const delta = value - startVal;

        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

        const tick = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = easeOutCubic(progress);
            setDisplay(Math.round((startVal + delta * eased)));
            if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [value, duration]);

    return <>{prefix}{formatter.format(display)}</>;
};

const Accounting = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const incomeLineData = useMemo(() => ({
        labels: ['Ocak', 'Şubat', 'Mart'],
        datasets: [
            {
                label: 'Gelir',
                data: [1150000, 1280000, 1282400],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102,126,234,0.2)',
                tension: 0.35,
                fill: true,
                pointRadius: 3,
            }
        ]
    }), []);

    const incomeLineOptions = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { callback: (v) => `₺${Number(v).toLocaleString('tr-TR')}` } }
        }
    }), []);

    const expensePieData = useMemo(() => ({
        labels: ['Personel', 'Kira', 'Elektrik & Su', 'İnternet', 'Malzeme', 'Pazarlama'],
        datasets: [
            {
                data: [420000, 85000, 25000, 12000, 180000, 65000],
                backgroundColor: ['#0ea5e9', '#a78bfa', '#34d399', '#f59e0b', '#ef4444', '#14b8a6'],
                borderColor: '#ffffff',
                borderWidth: 2,
            }
        ]
    }), []);

    const expensePieOptions = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
    }), []);

    return (
        <>

            <section className="dashboard-header">
                <div className="container">
                    <h1>Muhasebe & Finans</h1>
                    <p>Mali raporlar, bütçe takibi ve finansal analiz paneli</p>
                </div>
            </section>


            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-card reveal" style={{ animationDelay: '0.05s' }}>
                            <div className="stat-icon">💰</div>
                            <div className="stat-content">
                                <h3><AnimatedNumber value={2495000} /></h3>
                                <p>Aylık Ciro</p>
                            </div>
                        </div>
                        <div className="stat-card reveal" style={{ animationDelay: '0.12s' }}>
                            <div className="stat-icon">📈</div>
                            <div className="stat-content">
                                <h3><AnimatedNumber value={1282400} /></h3>
                                <p>Net Kar</p>
                            </div>
                        </div>
                        <div className="stat-card reveal" style={{ animationDelay: '0.19s' }}>
                            <div className="stat-icon">💳</div>
                            <div className="stat-content">
                                <h3><AnimatedNumber value={787000} /></h3>
                                <p>Toplam Giderler</p>
                            </div>
                        </div>
                        <div className="stat-card reveal" style={{ animationDelay: '0.26s' }}>
                            <div className="stat-icon">👥</div>
                            <div className="stat-content">
                                <h3><AnimatedNumber value={420000} /></h3>
                                <p>Personel Maaşları</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="dashboard-nav">
                <div className="container">
                    <div className="nav-buttons">
                        <button className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Genel Bakış</button>
                        <button className={`nav-button ${activeTab === 'income' ? 'active' : ''}`} onClick={() => setActiveTab('income')}>Gelir Raporu</button>
                        <button className={`nav-button ${activeTab === 'expense' ? 'active' : ''}`} onClick={() => setActiveTab('expense')}>Gider Raporu</button>
                        <button className={`nav-button ${activeTab === 'budget' ? 'active' : ''}`} onClick={() => setActiveTab('budget')}>Bütçe Analizi</button>
                        <button className={`nav-button ${activeTab === 'tax' ? 'active' : ''}`} onClick={() => setActiveTab('tax')}>Vergi Hesaplama</button>
                        <button className={`nav-button ${activeTab === 'cashflow' ? 'active' : ''}`} onClick={() => setActiveTab('cashflow')}>Nakit Akışı</button>
                    </div>
                </div>
            </section>


            <section className="accounting-section">
                <div className="container">
                    {activeTab === 'overview' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal" style={{ animationDelay: '0.05s' }}>
                                <h3>Aylık Gelir Tablosu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>Satış Gelirleri</span>
                                        <span className="positive">₺2.200.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Hizmet Gelirleri</span>
                                        <span className="positive">₺250.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Diğer Gelirler</span>
                                        <span className="positive">₺45.000</span>
                                    </div>
                                    <div className="accounting-row total">
                                        <span><strong>Toplam Gelir</strong></span>
                                        <span className="positive"><strong>₺2.495.000</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.12s' }}>
                                <h3>Aylık Gider Tablosu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>Personel Maaşları</span>
                                        <span className="negative">₺420.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Kira Giderleri</span>
                                        <span className="negative">₺85.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Elektrik & Su</span>
                                        <span className="negative">₺25.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>İnternet & Telefon</span>
                                        <span className="negative">₺12.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Malzeme Giderleri</span>
                                        <span className="negative">₺180.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Pazarlama Giderleri</span>
                                        <span className="negative">₺65.000</span>
                                    </div>
                                    <div className="accounting-row total">
                                        <span><strong>Toplam Gider</strong></span>
                                        <span className="negative"><strong>₺787.000</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.19s' }}>
                                <h3>Kar/Zarar Durumu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>Brüt Kar</span>
                                        <span className="positive">₺1.708.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Vergi (%20)</span>
                                        <span className="negative">₺341.600</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Sigorta Primleri</span>
                                        <span className="negative">₺84.000</span>
                                    </div>
                                    <div className="accounting-row total profit">
                                        <span><strong>Net Kar</strong></span>
                                        <span className="positive"><strong>₺1.282.400</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.26s' }}>
                                <h3>Aylık Bütçe Takibi</h3>
                                <div className="budget-items">
                                    <div className="budget-item">
                                        <div className="budget-info">
                                            <span>Personel Bütçesi</span>
                                            <span>₺420.000 / ₺450.000</span>
                                        </div>
                                        <div className="budget-bar">
                                            <div className="budget-progress" style={{ width: '93%' }}></div>
                                        </div>
                                        <span className="budget-percentage">93%</span>
                                    </div>

                                    <div className="budget-item">
                                        <div className="budget-info">
                                            <span>Pazarlama Bütçesi</span>
                                            <span>₺65.000 / ₺80.000</span>
                                        </div>
                                        <div className="budget-bar">
                                            <div className="budget-progress" style={{ width: '81%' }}></div>
                                        </div>
                                        <span className="budget-percentage">81%</span>
                                    </div>

                                    <div className="budget-item">
                                        <div className="budget-info">
                                            <span>Operasyonel Bütçe</span>
                                            <span>₺122.000 / ₺150.000</span>
                                        </div>
                                        <div className="budget-bar">
                                            <div className="budget-progress" style={{ width: '81%' }}></div>
                                        </div>
                                        <span className="budget-percentage">81%</span>
                                    </div>

                                    <div className="budget-item">
                                        <div className="budget-info">
                                            <span>AR-GE Bütçesi</span>
                                            <span>₺45.000 / ₺60.000</span>
                                        </div>
                                        <div className="budget-bar">
                                            <div className="budget-progress" style={{ width: '75%' }}></div>
                                        </div>
                                        <span className="budget-percentage">75%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.33s' }}>
                                <h3>3 Aylık Karşılaştırma</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>Ocak 2025</span>
                                        <span className="positive">₺1.150.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Şubat 2025</span>
                                        <span className="positive">₺1.280.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Mart 2025</span>
                                        <span className="positive">₺1.282.400</span>
                                    </div>
                                    <div className="accounting-row total">
                                        <span><strong>Ortalama Kar</strong></span>
                                        <span className="positive"><strong>₺1.237.467</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.4s' }}>
                                <h3>Vergi Hesaplamaları</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>KDV (₺2.450.000 × %18)</span>
                                        <span className="negative">₺441.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Kurumlar Vergisi (%20)</span>
                                        <span className="negative">₺341.600</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Damga Vergisi</span>
                                        <span className="negative">₺12.250</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>SGK Primi (%15.5)</span>
                                        <span className="negative">₺65.100</span>
                                    </div>
                                    <div className="accounting-row total">
                                        <span><strong>Toplam Vergi Yükü</strong></span>
                                        <span className="negative"><strong>₺859.950</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="accounting-card reveal" style={{ animationDelay: '0.47s' }}>
                                <h3>Nakit Akış Projeksiyonu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row">
                                        <span>Mevcut Nakit</span>
                                        <span className="positive">₺850.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Beklenen Tahsilatlar</span>
                                        <span className="positive">₺1.200.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Planlanan Ödemeler</span>
                                        <span className="negative">₺650.000</span>
                                    </div>
                                    <div className="accounting-row">
                                        <span>Yatırım Harcamaları</span>
                                        <span className="negative">₺200.000</span>
                                    </div>
                                    <div className="accounting-row total profit">
                                        <span><strong>Ay Sonu Tahmini Nakit</strong></span>
                                        <span className="positive"><strong>₺1.200.000</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'income' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal"><h3>Aylık Gelir Tablosu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row"><span>Satış Gelirleri</span><span className="positive">₺2.200.000</span></div>
                                    <div className="accounting-row"><span>Hizmet Gelirleri</span><span className="positive">₺250.000</span></div>
                                    <div className="accounting-row"><span>Diğer Gelirler</span><span className="positive">₺45.000</span></div>
                                    <div className="accounting-row total"><span><strong>Toplam Gelir</strong></span><span className="positive"><strong>₺2.495.000</strong></span></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'expense' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal"><h3>Aylık Gider Tablosu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row"><span>Personel Maaşları</span><span className="negative">₺420.000</span></div>
                                    <div className="accounting-row"><span>Kira Giderleri</span><span className="negative">₺85.000</span></div>
                                    <div className="accounting-row"><span>Elektrik & Su</span><span className="negative">₺25.000</span></div>
                                    <div className="accounting-row"><span>İnternet & Telefon</span><span className="negative">₺12.000</span></div>
                                    <div className="accounting-row"><span>Malzeme Giderleri</span><span className="negative">₺180.000</span></div>
                                    <div className="accounting-row"><span>Pazarlama Giderleri</span><span className="negative">₺65.000</span></div>
                                    <div className="accounting-row total"><span><strong>Toplam Gider</strong></span><span className="negative"><strong>₺787.000</strong></span></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'budget' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal"><h3>Aylık Bütçe Takibi</h3>
                                <div className="budget-items">
                                    <div className="budget-item">
                                        <div className="budget-info"><span>Personel Bütçesi</span><span>₺420.000 / ₺450.000</span></div>
                                        <div className="budget-bar"><div className="budget-progress" style={{ width: '93%' }}></div></div>
                                        <span className="budget-percentage">93%</span>
                                    </div>
                                    <div className="budget-item">
                                        <div className="budget-info"><span>Pazarlama Bütçesi</span><span>₺65.000 / ₺80.000</span></div>
                                        <div className="budget-bar"><div className="budget-progress" style={{ width: '81%' }}></div></div>
                                        <span className="budget-percentage">81%</span>
                                    </div>
                                </div>
                            </div>
                            <div className="accounting-card reveal"><h3>Finansal Hedefler 2025</h3>
                                <div className="budget-items">
                                    <div className="budget-item"><div className="budget-info"><span>Yıllık Ciro Hedefi</span><span>₺7.350.000 / ₺30.000.000</span></div><div className="budget-bar"><div className="budget-progress" style={{ width: '24.5%' }}></div></div><span className="budget-percentage">24.5% (3 ay)</span></div>
                                    <div className="budget-item"><div className="budget-info"><span>Net Kar Hedefi</span><span>₺3.720.000 / ₺12.000.000</span></div><div className="budget-bar"><div className="budget-progress" style={{ width: '31%' }}></div></div><span className="budget-percentage">31%</span></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'tax' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal"><h3>Vergi Hesaplamaları</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row"><span>KDV (₺2.450.000 × %18)</span><span className="negative">₺441.000</span></div>
                                    <div className="accounting-row"><span>Kurumlar Vergisi (%20)</span><span className="negative">₺341.600</span></div>
                                    <div className="accounting-row"><span>Damga Vergisi</span><span className="negative">₺12.250</span></div>
                                    <div className="accounting-row"><span>SGK Primi (%15.5)</span><span className="negative">₺65.100</span></div>
                                    <div className="accounting-row total"><span><strong>Toplam Vergi Yükü</strong></span><span className="negative"><strong>₺859.950</strong></span></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'cashflow' && (
                        <div className="accounting-grid">
                            <div className="accounting-card reveal"><h3>Nakit Akış Projeksiyonu</h3>
                                <div className="accounting-table">
                                    <div className="accounting-row"><span>Mevcut Nakit</span><span className="positive">₺850.000</span></div>
                                    <div className="accounting-row"><span>Beklenen Tahsilatlar</span><span className="positive">₺1.200.000</span></div>
                                    <div className="accounting-row"><span>Planlanan Ödemeler</span><span className="negative">₺650.000</span></div>
                                    <div className="accounting-row"><span>Yatırım Harcamaları</span><span className="negative">₺200.000</span></div>
                                    <div className="accounting-row total profit"><span><strong>Ay Sonu Tahmini Nakit</strong></span><span className="positive"><strong>₺1.200.000</strong></span></div>
                                </div>
                            </div>
                        </div>
                    )}


                    {activeTab === 'overview' && (
                        <div style={{ marginTop: '3rem' }}>
                            <div className="accounting-grid">
                                <div className="accounting-card reveal" style={{ animationDelay: '0.1s' }}>
                                    <h3>📊 Gelir Trendi (3 Ay)</h3>
                                    <div className="chart-box"><Line data={incomeLineData} options={incomeLineOptions} /></div>
                                </div>

                                <div className="accounting-card reveal" style={{ animationDelay: '0.18s' }}>
                                    <h3>🎯 Gider Dağılımı</h3>
                                    <div className="chart-box"><Doughnut data={expensePieData} options={expensePieOptions} /></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <section style={{ padding: '3rem 0', background: 'white' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '3rem' }}>
                        <h2 style={{ color: '#495057', fontSize: '2.5rem', fontWeight: '600' }}>Finansal Hedefler 2025</h2>
                        <p style={{ color: '#6c757d', fontSize: '1.1rem', marginTop: '1rem' }}>Yıllık hedeflerimize ulaşma durumumuz</p>
                    </div>

                    <div className="accounting-grid">
                        <div className="accounting-card">
                            <h3>🎯 Yıllık Hedefler</h3>
                            <div className="budget-items">
                                <div className="budget-item">
                                    <div className="budget-info">
                                        <span>Yıllık Ciro Hedefi</span>
                                        <span>₺7.350.000 / ₺30.000.000</span>
                                    </div>
                                    <div className="budget-bar">
                                        <div className="budget-progress" style={{ width: '24.5%', background: 'linear-gradient(90deg, #28a745, #20c997)' }}></div>
                                    </div>
                                    <span className="budget-percentage">24.5% (3 ay)</span>
                                </div>

                                <div className="budget-item">
                                    <div className="budget-info">
                                        <span>Net Kar Hedefi</span>
                                        <span>₺3.720.000 / ₺12.000.000</span>
                                    </div>
                                    <div className="budget-bar">
                                        <div className="budget-progress" style={{ width: '31%', background: 'linear-gradient(90deg, #17a2b8, #20c997)' }}></div>
                                    </div>
                                    <span className="budget-percentage">31% (Hedefin üstünde!)</span>
                                </div>

                                <div className="budget-item">
                                    <div className="budget-info">
                                        <span>Yatırım Hedefi</span>
                                        <span>₺600.000 / ₺2.400.000</span>
                                    </div>
                                    <div className="budget-bar">
                                        <div className="budget-progress" style={{ width: '25%', background: 'linear-gradient(90deg, #ffc107, #fd7e14)' }}></div>
                                    </div>
                                    <span className="budget-percentage">25%</span>
                                </div>
                            </div>
                        </div>

                        <div className="accounting-card">
                            <h3>📈 Performans Göstergeleri</h3>
                            <div className="accounting-table">
                                <div className="accounting-row">
                                    <span>Karlılık Oranı</span>
                                    <span className="positive">%52.4</span>
                                </div>
                                <div className="accounting-row">
                                    <span>Operasyonel Verimlilik</span>
                                    <span className="positive">%87.2</span>
                                </div>
                                <div className="accounting-row">
                                    <span>Nakit Dönüş Hızı</span>
                                    <span className="positive">45 gün</span>
                                </div>
                                <div className="accounting-row">
                                    <span>ROI (Yatırım Getirisi)</span>
                                    <span className="positive">%34.7</span>
                                </div>
                                <div className="accounting-row total profit">
                                    <span><strong>Genel Performans</strong></span>
                                    <span className="positive"><strong>Mükemmel</strong></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <footer className="footer">
                <div className="container">
                    <p>&copy; 2025 TechCorp Muhasebe Sistemi. Tüm hakları saklıdır.</p>
                </div>
            </footer>
        </>
    );
};

export default Accounting;
