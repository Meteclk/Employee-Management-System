import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import { authApi, employeeApi, leaveRequestApi, tokenManager } from './services/api';
import { Dashboard, LeaveRequest, LeaveManagement, Accounting, LoginPage, Navbar } from './home';
import Toast from './home/Toast';
import { NotificationProvider } from './services/NotificationContext';

function App() {
  return (
    <Router>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </Router>
  );
}

function AppContent() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [employees, setEmployees] = useState([]);
  const [showAddEmployeeForm, setShowAddEmployeeForm] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    position: '',
    department: 'Yazılım',
    email: '',
    phone: '',
    avatar: '👨‍💻',
    status: 'Aktif'
  });
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [newLeaveRequest, setNewLeaveRequest] = useState({
    leaveType: 'Yıllık İzin',
    startDate: '',
    endDate: '',
    reason: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  useEffect(() => {
    const token = tokenManager.getToken();
    const userData = localStorage.getItem('user_data');

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setCurrentUser(user);
        setIsLoggedIn(true);
        loadEmployees();

        if (user.role === 'Çalışan') {
          loadUserLeaveRequests();
        } else if (user.role === 'Yönetici') {
          loadAllLeaveRequests();
        }
      } catch (err) {
        console.error('Token geçersiz:', err);
        tokenManager.removeToken();
        localStorage.removeItem('user_data');
      }
    }

  }, []);


  useEffect(() => {
    if (isLoggedIn && currentUser && currentUser.role === 'Yönetici') {
      loadEmployees();
    }

  }, [isLoggedIn, currentUser]);


  const loadUserLeaveRequests = async () => {
    if (!currentUser) return;
    try {
      setLoading(true);
      const userLeaveRequests = await leaveRequestApi.getUserLeaveRequestsByUsername(currentUser.username);
      setLeaveRequests(userLeaveRequests);
    } catch (err) {
      setError('İzin talepleri yüklenirken hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const loadAllLeaveRequests = async () => {
    try {
      setLoading(true);
      const allLeaveRequests = await leaveRequestApi.getLeaveRequests();
      setLeaveRequests(allLeaveRequests);
    } catch (err) {
      setError('İzin talepleri yüklenirken hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const loadEmployees = async () => {
    try {
      setLoading(true);
      const employeesData = await employeeApi.getEmployees();
      setEmployees(employeesData);
      setError(null);
    } catch (err) {
      setError('Çalışan verileri yüklenirken hata oluştu: ' + err.message);
      console.error('Error loading employees:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkExpiredLeaves = async () => {
    try {
      setLoading(true);
      setError(null);
      await leaveRequestApi.checkExpiredLeaves();
      alert('İzin süreleri kontrol edildi ve gerekli güncellemeler yapıldı.');
      await loadEmployees();
    } catch (err) {
      setError('İzin kontrolü yapılırken hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const response = await authApi.login(loginForm.username, loginForm.password);

      tokenManager.setToken(response.token);


      const userData = {
        username: response.username,
        name: response.name,
        role: response.role
      };

      localStorage.setItem('user_data', JSON.stringify(userData));

      setCurrentUser(userData);
      setIsLoggedIn(true);
      setLoginForm({ username: '', password: '' });

      await loadEmployees();

      if (userData.role === 'Çalışan') {
        await loadUserLeaveRequests();
      } else if (userData.role === 'Yönetici') {
        await loadAllLeaveRequests();
      }


      navigate('/dashboard');

    } catch (err) {
      setError('Giriş başarısız: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      tokenManager.removeToken();
      localStorage.removeItem('user_data');
      setCurrentUser(null);
      setIsLoggedIn(false);
      setEmployees([]);
      setLeaveRequests([]);
      setError(null);
      navigate('/login');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const handleNewEmployeeChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee(prev => ({
      ...prev,
      [name]: value
    }));
  };


  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await employeeApi.createEmployee(newEmployee);

      setNewEmployee({
        name: '',
        position: '',
        department: 'Yazılım',
        email: '',
        phone: '',
        avatar: '👨‍💻',
        status: 'Aktif'
      });

      setShowAddEmployeeForm(false);
      await loadEmployees();

      alert('Yeni çalışan başarıyla eklendi!');

    } catch (err) {
      setError('Çalışan eklenirken hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const toggleAddEmployeeForm = () => {
    setShowAddEmployeeForm(!showAddEmployeeForm);
    setError(null);
  };

  const handleDeleteEmployee = async (employeeId, employeeName) => {
    if (currentUser.role !== 'Yönetici') {
      alert('Bu işlem için yetkiniz bulunmamaktadır.');
      return;
    }

    const isConfirmed = window.confirm(
      `"${employeeName}" adlı çalışanı silmek istediğinizden emin misiniz?\n\nBu işlem geri alınamaz ve çalışan veritabanından kalıcı olarak silinecektir.`
    );

    if (!isConfirmed) {
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await employeeApi.deleteEmployee(employeeId);
      await loadEmployees();

      alert(`"${employeeName}" adlı çalışan başarıyla silindi.`);

    } catch (err) {
      setError(`Çalışan silinirken hata oluştu: ${err.message}`);
      console.error('Error deleting employee:', err);
    } finally {
      setLoading(false);
    }
  };


  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const leaveRequestData = {
        userName: currentUser.username,
        employeeName: currentUser.name,
        leaveType: newLeaveRequest.leaveType,
        startDate: newLeaveRequest.startDate,
        endDate: newLeaveRequest.endDate,
        reason: newLeaveRequest.reason
      };

      await leaveRequestApi.createLeaveRequest(leaveRequestData);
      alert('İzin talebiniz başarıyla gönderildi!');


      setNewLeaveRequest({
        leaveType: 'Yıllık İzin',
        startDate: '',
        endDate: '',
        reason: ''
      });


      await loadUserLeaveRequests();

    } catch (err) {
      setError('İzin talebi gönderilirken hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveLeave = async (requestId) => {
    try {
      setLoading(true);
      const comment = prompt('Onay yorumu (opsiyonel):');

      await leaveRequestApi.approveLeaveRequest(requestId, comment);
      alert('İzin talebi onaylandı! Çalışan durumu "İzinli" olarak güncellendi.');


      await loadAllLeaveRequests();

      await loadEmployees();

    } catch (err) {
      alert('Hata: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const handleRejectLeave = async (requestId) => {
    try {
      setLoading(true);
      const comment = prompt('Red sebebi:');

      if (comment) {
        await leaveRequestApi.rejectLeaveRequest(requestId, comment);
        alert('İzin talebi reddedildi! Çalışan durumu güncellendi.');


        await loadAllLeaveRequests();

        await loadEmployees();
      }

    } catch (err) {
      alert('Hata: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  const handleDeleteLeaveRequest = async (requestId, employeeName) => {
    try {
      setLoading(true);

      if (window.confirm(`"${employeeName}" adlı çalışanın izin talebini silmek istediğinizden emin misiniz?`)) {
        await leaveRequestApi.deleteLeaveRequest(requestId);
        alert('İzin talebi başarıyla silindi.');


        await loadAllLeaveRequests();

        await loadEmployees();
      }

    } catch (err) {
      alert('Hata: ' + err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="App">
      {isLoggedIn && (
        <Navbar
          currentUser={currentUser}
          handleLogout={handleLogout}
        />
      )}

      {isLoggedIn && <Toast />}

      <Routes>
        <Route path="/login" element={
          !isLoggedIn ? (
            <LoginPage
              error={error}
              loginForm={loginForm}
              handleLogin={handleLogin}
              handleInputChange={handleInputChange}
              loading={loading}
            />
          ) : (
            <Navigate to="/dashboard" replace />
          )
        } />

        {isLoggedIn ? (
          <>
            <Route path="/dashboard" element={
              <Dashboard
                employees={employees}
                loading={loading}
                error={error}
                currentUser={currentUser}
                showAddEmployeeForm={showAddEmployeeForm}
                newEmployee={newEmployee}
                handleAddEmployee={handleAddEmployee}
                handleNewEmployeeChange={handleNewEmployeeChange}
                toggleAddEmployeeForm={toggleAddEmployeeForm}
                handleDeleteEmployee={handleDeleteEmployee}
                loadEmployees={loadEmployees}
                checkExpiredLeaves={checkExpiredLeaves}
              />
            } />

            <Route path="/leave-request" element={
              currentUser?.role === 'Çalışan' ? (
                <LeaveRequest
                  error={error}
                  loading={loading}
                  currentUser={currentUser}
                  newLeaveRequest={newLeaveRequest}
                  setNewLeaveRequest={setNewLeaveRequest}
                  leaveRequests={leaveRequests}
                  loadUserLeaveRequests={loadUserLeaveRequests}
                  handleLeaveSubmit={handleLeaveSubmit}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } />

            <Route path="/leave-management" element={
              currentUser?.role === 'Yönetici' ? (
                <LeaveManagement
                  leaveRequests={leaveRequests}
                  loading={loading}
                  loadAllLeaveRequests={loadAllLeaveRequests}
                  loadEmployees={loadEmployees}
                  handleApproveLeave={handleApproveLeave}
                  handleRejectLeave={handleRejectLeave}
                  handleDeleteLeaveRequest={handleDeleteLeaveRequest}
                />
              ) : (
                <Navigate to="/dashboard" replace />
              )
            } />

            <Route path="/accounting" element={<Accounting />} />

            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default App;