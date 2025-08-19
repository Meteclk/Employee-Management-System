import React from 'react';

const LeaveManagement = ({
    leaveRequests,
    loading,
    loadAllLeaveRequests,
    handleApproveLeave,
    handleRejectLeave,
    handleDeleteLeaveRequest
}) => {

    return (
        <>

            <section className="dashboard-header">
                <div className="container">
                    <h1>İzin Talebi Yönetimi</h1>
                    <p>Çalışan izin taleplerini onaylayın veya reddedin</p>
                </div>
            </section>


            <section className="stats-section">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h2>Tüm İzin Talepleri</h2>
                        <button
                            onClick={async () => {
                                await loadAllLeaveRequests();
                            }}
                            className="btn btn-primary"
                            style={{ padding: '10px 20px' }}
                        >
                            🔄 Yenile
                        </button>
                    </div>

                    <div className="employees-table">
                        <div className="table-header">
                            <div className="table-row">
                                <div className="table-cell">Çalışan</div>
                                <div className="table-cell">İzin Türü</div>
                                <div className="table-cell">Başlangıç</div>
                                <div className="table-cell">Bitiş</div>
                                <div className="table-cell">Gün</div>
                                <div className="table-cell">Sebep</div>
                                <div className="table-cell">Durum</div>
                                <div className="table-cell">İşlemler</div>
                            </div>
                        </div>
                        <div className="table-body">
                            {leaveRequests.map((request) => (
                                <div key={request.id} className="table-row">
                                    <div className="table-cell">{request.employeeName}</div>
                                    <div className="table-cell">{request.leaveType}</div>
                                    <div className="table-cell">{new Date(request.startDate).toLocaleDateString('tr-TR')}</div>
                                    <div className="table-cell">{new Date(request.endDate).toLocaleDateString('tr-TR')}</div>
                                    <div className="table-cell">{request.days} gün</div>
                                    <div className="table-cell" style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {request.reason}
                                    </div>
                                    <div className="table-cell">
                                        <span className={`status ${request.status === 'Onaylandı' ? 'active' :
                                            request.status === 'Reddedildi' ? 'inactive' : 'pending'
                                            }`}>
                                            {request.status}
                                        </span>
                                    </div>
                                    <div className="table-cell">
                                        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                                            {request.status === 'Beklemede' ? (
                                                <>
                                                    <button
                                                        onClick={() => handleApproveLeave(request.id)}
                                                        className="btn btn-success"
                                                        style={{ backgroundColor: '#28a745', padding: '5px 10px', fontSize: '12px' }}
                                                    >
                                                        ✅ Onayla
                                                    </button>
                                                    <button
                                                        onClick={() => handleRejectLeave(request.id)}
                                                        className="btn btn-danger"
                                                        style={{ backgroundColor: '#dc3545', padding: '5px 10px', fontSize: '12px' }}
                                                    >
                                                        ❌ Reddet
                                                    </button>
                                                </>
                                            ) : (
                                                <span style={{ fontSize: '12px', color: '#6c757d' }}>
                                                    {request.status}
                                                </span>
                                            )}
                                            <button
                                                onClick={() => handleDeleteLeaveRequest(request.id)}
                                                className="btn btn-danger"
                                                style={{
                                                    backgroundColor: '#6c757d',
                                                    borderColor: '#6c757d',
                                                    padding: '5px 8px',
                                                    fontSize: '12px',
                                                    marginLeft: 'auto'
                                                }}
                                                title="İzin talebini sil"
                                            >
                                                🗑️ Sil
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default LeaveManagement;
