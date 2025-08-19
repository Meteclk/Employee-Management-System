import React from 'react';

const LeaveRequest = ({
    error,
    loading,
    currentUser,
    newLeaveRequest,
    setNewLeaveRequest,
    leaveRequests,
    loadUserLeaveRequests,
    handleLeaveSubmit
}) => {

    return (
        <>

            <section className="dashboard-header">
                <div className="container">
                    <h1>İzin Talebi</h1>
                    <p>Yöneticinize izin talebinizi gönderin</p>
                </div>
            </section>


            <section className="stats-section">
                <div className="container">
                    <div className="accounting-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h3>Yeni İzin Talebi Oluştur</h3>
                        <form onSubmit={handleLeaveSubmit}>
                            {error && (
                                <div style={{
                                    color: '#dc3545',
                                    backgroundColor: '#f8d7da',
                                    border: '1px solid #f5c6cb',
                                    borderRadius: '4px',
                                    padding: '15px',
                                    marginBottom: '20px'
                                }}>
                                    {error}
                                </div>
                            )}

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>İzin Türü *</label>
                                    <select
                                        name="leaveType"
                                        value={newLeaveRequest.leaveType}
                                        onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, leaveType: e.target.value })}
                                        className="form-input"
                                        required
                                        style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
                                    >
                                        <option value="Yıllık İzin">Yıllık İzin</option>
                                        <option value="Hastalık İzni">Hastalık İzni</option>
                                        <option value="Mazeret İzni">Mazeret İzni</option>
                                        <option value="Evlilik İzni">Evlilik İzni</option>
                                        <option value="Babalık İzni">Babalık İzni</option>
                                        <option value="Diğer">Diğer</option>
                                    </select>
                                </div>
                                <div></div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Başlangıç Tarihi *</label>
                                    <input
                                        type="date"
                                        name="startDate"
                                        value={newLeaveRequest.startDate}
                                        onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, startDate: e.target.value })}
                                        className="form-input"
                                        required
                                        style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
                                    />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Bitiş Tarihi *</label>
                                    <input
                                        type="date"
                                        name="endDate"
                                        value={newLeaveRequest.endDate}
                                        onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, endDate: e.target.value })}
                                        className="form-input"
                                        required
                                        style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
                                    />
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>İzin Sebebi *</label>
                                <textarea
                                    name="reason"
                                    value={newLeaveRequest.reason}
                                    onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, reason: e.target.value })}
                                    className="form-input"
                                    placeholder="İzin alma sebebinizi açıklayın..."
                                    required
                                    rows="4"
                                    style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                                style={{
                                    backgroundColor: '#007bff',
                                    borderColor: '#007bff',
                                    padding: '12px 30px',
                                    fontSize: '16px',
                                    borderRadius: '5px',
                                    cursor: loading ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {loading ? 'Gönderiliyor...' : '📤 İzin Talebini Gönder'}
                            </button>
                        </form>
                    </div>


                    <div style={{ marginTop: '40px' }}>
                        <h3>Mevcut İzin Talepleriniz</h3>
                        <div className="employees-table">
                            <div className="table-header">
                                <div className="table-row">
                                    <div className="table-cell">İzin Türü</div>
                                    <div className="table-cell">Başlangıç</div>
                                    <div className="table-cell">Bitiş</div>
                                    <div className="table-cell">Gün Sayısı</div>
                                    <div className="table-cell">Durum</div>
                                    <div className="table-cell">Admin Yorumu</div>
                                    <div className="table-cell">Tarih</div>
                                </div>
                            </div>
                            <div className="table-body">
                                {leaveRequests.map((request) => (
                                    <div key={request.id} className="table-row">
                                        <div className="table-cell">{request.leaveType}</div>
                                        <div className="table-cell">{new Date(request.startDate).toLocaleDateString('tr-TR')}</div>
                                        <div className="table-cell">{new Date(request.endDate).toLocaleDateString('tr-TR')}</div>
                                        <div className="table-cell">{request.days} gün</div>
                                        <div className="table-cell">
                                            <span className={`status ${request.status === 'Onaylandı' ? 'active' :
                                                request.status === 'Reddedildi' ? 'inactive' : 'pending'
                                                }`}>
                                                {request.status}
                                            </span>
                                        </div>
                                        <div className="table-cell">{request.adminComment || '-'}</div>
                                        <div className="table-cell">{new Date(request.createdAt).toLocaleDateString('tr-TR')}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default LeaveRequest;
