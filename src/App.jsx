import React, { useState, useEffect } from 'react';

// Komponen untuk menyisipkan semua CSS yang dibutuhkan
const GlobalStyles = () => (
  <style>{`
    /* Gaya dari loginstyle.css */
    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    body {
        font-family: 'Nunito Sans', -apple-system, Roboto, Helvetica, sans-serif;
        font-size: 18px;
        background-color: #F5F6FA;
        overflow-x: hidden;
    }

    .create-account-page {
        background-color: #FFF;
        overflow: hidden;
    }

    .main-background {
        background-color: #4880FF;
        width: 100%;
        min-height: 100vh;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 40px 20px;
    }

    .background-shapes {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
    }

    .signup-container {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
    }

    .signup-card {
        border-radius: 24px;
        background-color: #FFF;
        border: 0.3px solid #B9B9B9;
        display: flex;
        width: 630px;
        max-width: 100%;
        flex-direction: column;
        align-items: stretch;
        padding: 60px 57px;
    }

    .signup-title {
        color: #202224;
        font-size: 32px;
        font-weight: 700;
        text-align: center;
        margin: 0 0 15px 0;
    }

    .signup-subtitle {
        color: #202224;
        font-size: 18px;
        font-weight: 600;
        opacity: 0.8;
        text-align: center;
        margin-bottom: 61px;
    }

    .signup-form {
        width: 100%;
    }

    .form-group {
        margin-bottom: 25px;
    }

    .form-label {
        color: #202224;
        font-size: 18px;
        font-weight: 600;
        display: block;
        margin-bottom: 15px;
    }

    .form-input {
        width: 100%;
        height: 56px;
        border-radius: 8px;
        border: 1px solid #D8D8D8;
        background: #F1F4F9;
        padding: 16px;
        font-family: 'Nunito Sans', -apple-system, Roboto, Helvetica, sans-serif;
        font-size: 18px;
        font-weight: 600;
        color: #202224;
        outline: none;
    }
    
    .form-input:focus {
        border-color: #4880FF;
    }

    .password-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
    }

    .forget-password {
        color: #202224;
        font-size: 18px;
        font-weight: 600;
        opacity: 0.6;
        text-decoration: none;
        cursor: pointer;
    }

    .terms-checkbox {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 25px;
    }

    .checkbox-input {
        width: 24px;
        height: 24px;
        border-radius: 6px;
        border: 0.6px solid #A3A3A3;
        background: #FFF;
        position: relative;
        appearance: none;
        cursor: pointer;
        outline: none;
    }

    .checkbox-input:checked {
        background: #4880FF;
        border-color: #4880FF;
    }

    .checkbox-input:checked::after {
        content: '';
        position: absolute;
        left: 8px;
        top: 4px;
        width: 6px;
        height: 12px;
        border: solid white;
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
    }
    
    .checkbox-label {
        color: #202224;
        font-size: 18px;
        font-weight: 600;
        opacity: 0.8;
        cursor: pointer;
    }

    .signup-button {
        width: 100%;
        max-width: 418px;
        height: 56px;
        border-radius: 8px;
        background: #4880FF;
        border: none;
        color: #FFF;
        font-family: 'Nunito Sans', -apple-system, Roboto, Helvetica, sans-serif;
        font-size: 20px;
        font-weight: 700;
        cursor: pointer;
        margin: 55px auto 18px auto;
        display: block;
        transition: all 0.2s ease;
    }
    
    .signup-button:hover {
        opacity: 0.9;
    }

    .login-section {
        text-align: center;
        margin-top: 18px;
    }

    .login-text {
        color: #202224;
        font-size: 18px;
        font-weight: 600;
        opacity: 0.65;
    }

    .login-link {
        color: #5A8CFF;
        font-size: 18px;
        font-weight: 700;
        text-decoration: underline;
        margin-left: 6px;
        cursor: pointer;
    }

    /* Gaya dari admin_dashboard/dashboard.html */
    .dashboard-layout {
        display: flex;
        min-height: 100vh;
    }
    
    .sidebar {
        width: 240px;
        background: #FFF;
        border-right: 0.9px solid #E0E0E0;
        flex-shrink: 0;
        transition: transform 0.3s ease-in-out;
    }
    
    .logo {
        padding: 24px 66px;
        font-size: 20px;
        font-weight: 800;
    }
    
    .logo .text-blue {
        color: #4880FF;
    }
    
    .sidebar-divider {
        height: 0.6px;
        background: #E0E0E0;
        margin: 50px 0;
    }
    
    .sidebar-menu {
        padding: 0;
    }
    
    .sidebar-item {
        height: 50px;
        display: flex;
        align-items: center;
        padding: 0 40px 0 78px;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.3px;
        cursor: pointer;
        position: relative;
        transition: all 0.2s ease;
    }
    
    .sidebar-item:not(.active):hover {
        background-color: #f0f4ff;
    }

    .sidebar-item.active {
        background: #4880FF;
        color: #FFF;
        border-radius: 6px;
        margin: 0 24px 0 0;
    }
    
    .sidebar-item.active::before {
        content: '';
        position: absolute;
        left: -5px;
        top: 0;
        width: 9px;
        height: 50px;
        background: #4880FF;
        border-radius: 4px;
    }
    
    .main-content {
        flex: 1;
        background: #F5F6FA;
        overflow-y: auto;
        width: 100%;
    }
    
    .top-bar {
        height: 70px;
        background: #FFF;
        display: flex;
        align-items: center;
        padding: 0 30px;
        gap: 24px;
    }
    
    .menu-icon {
        font-size: 22px;
        opacity: 0.898;
        cursor: pointer;
        display: none; /* Sembunyikan di desktop */
    }
    
    .search-container {
        width: 388px;
        height: 38px;
        position: relative;
    }
    
    .search-input {
        width: 100%;
        height: 100%;
        border-radius: 19px;
        border: 0.6px solid #D5D5D5;
        background: #F5F6FA;
        padding: 0 20px 0 45px;
        font-size: 14px;
        color: #202224;
    }

    .search-input::placeholder {
        opacity: 0.5;
    }
    
    .search-icon {
        position: absolute;
        left: 17px;
        top: 50%;
        transform: translateY(-50%);
        width: 15px;
        height: 15px;
        opacity: 0.5;
    }
    
    .content-area {
        padding: 40px 50px;
    }
    
    .table-container {
        background: #FFF;
        border-radius: 8px;
        overflow-x: auto;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    
    .table {
        width: 100%;
        border-collapse: collapse;
    }
    
    .table th, .table td {
        padding: 16px;
        text-align: left;
        white-space: nowrap;
    }

    .table th {
        background: #F8F9FA;
        font-weight: 600;
        border-bottom: 1px solid #E0E0E0;
    }
    
    .table td {
        border-bottom: 1px solid #F0F0F0;
    }
    
    .table tr:last-child td {
        border-bottom: none;
    }
    
    .table tr:hover {
        background: #f8f9fa;
    }
    
    .form-container {
        background: #FFF;
        padding: 50px;
        border-radius: 8px;
        max-width: 1013px;
        margin: 0 auto;
    }
    
    .form-row {
        display: flex;
        flex-wrap: wrap;
        gap: 40px;
        margin-bottom: 20px;
    }
    
    .form-col {
        flex: 1;
        min-width: 250px;
    }
    
    .form-field {
        margin-bottom: 25px;
    }
    
    .form-field label {
        display: block;
        font-size: 20px;
        font-weight: 600;
        margin-bottom: 7px;
    }
    
    .form-field input {
        width: 100%;
        height: 37px;
        border: 1px solid #000;
        background: #FFF;
        padding: 0 12px;
        font-size: 14px;
    }
    
    .btn-group {
        display: flex;
        gap: 15px;
        justify-content: flex-end;
        margin-top: 40px;
    }
    
    .btn {
        padding: 8px 20px;
        border-radius: 6px;
        border: none;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        height: 34px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.2s;
    }
    
    .btn-edit { background: #00A00D; color: #FFF; }
    .btn-edit:hover { background: #008a0b; }
    
    .btn-delete { background: #FF1A1A; color: #FFF; }
    .btn-delete:hover { background: #e01717; }
    
    .btn-add { background: #4880FF; color: #FFF; }
    .btn-add:hover { background: #3a6fe0; }
    
    .btn-cancel { background: #868e96; color: #FFF; }
    .btn-cancel:hover { background: #6c757d; }

    .modal-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.5); display: flex;
        justify-content: center; align-items: center; z-index: 1000;
    }
    .modal-content {
        background: #fff; padding: 30px; border-radius: 8px; text-align: center;
        width: 90%; max-width: 400px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }
    .modal-content h3 { margin-bottom: 15px; }
    .modal-content p { margin-bottom: 25px; color: #555; }

    @media (max-width: 768px) {
        .menu-icon { display: block; }
        .sidebar {
            position: fixed;
            left: 0; top: 0; height: 100%; z-index: 200;
            transform: translateX(-240px);
        }
        .sidebar.show {
            transform: translateX(0);
        }
        .content-area { padding: 20px; }
        .search-container { width: 100%; max-width: 250px; }
        .form-container { padding: 20px; }
    }
  `}</style>
);

const BackgroundShapes = () => (
    <svg className="background-shapes" viewBox="0 0 1440 1070" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M272.5 1380.44C519.647 1380.44 720 1180.09 720 932.944C720 800.82 401.153 910.36 310.095 828.444C230.823 757.131 387.523 485.444 272.5 485.444C25.3526 485.444 -175 685.797 -175 932.944C-175 1180.09 25.3526 1380.44 272.5 1380.44Z" fill="#568AFF"/>
        <path opacity="0.541829" fillRule="evenodd" clipRule="evenodd" d="M864.471 -208.471C814.505 74.8982 1003.72 345.119 1287.08 395.085C1438.57 421.796 1377.44 34.0743 1489.77 -53.768C1587.56 -130.241 1867.39 104.351 1890.64 -27.5293C1940.61 -310.898 1751.4 -581.119 1468.03 -631.085C1184.66 -681.05 914.436 -491.84 864.471 -208.471Z" fill="#568AFF"/>
        <path opacity="0.6" fillRule="evenodd" clipRule="evenodd" d="M219.512 -233.502C-12.7302 -148.972 -132.475 107.822 -47.946 340.065C-2.7568 464.221 259.396 252.235 372.979 298.067C471.861 337.967 417.534 646.864 525.62 607.523C757.863 522.994 877.608 266.2 793.079 33.9569C708.55 -198.286 451.755 -318.031 219.512 -233.502Z" fill="#568AFF"/>
        <path fillRule="evenodd" clipRule="evenodd" d="M2006.38 1032.4C2061.52 719.665 1852.7 421.436 1539.96 366.292C1372.77 336.812 1440.24 764.72 1316.27 861.667C1208.34 946.066 899.512 687.159 873.848 832.709C818.703 1145.45 1027.53 1443.68 1340.26 1498.82C1653 1553.97 1951.23 1345.14 2006.38 1032.4Z" fill="#568AFF"/>
    </svg>
);

const LoginPage = ({ setPage, onLogin }) => {
    const handleLogin = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="create-account-page">
            <div className="main-background">
                <BackgroundShapes />
                <div className="signup-container">
                    <div className="signup-card">
                        <h1 className="signup-title">Login to Account</h1>
                        <p className="signup-subtitle">Please enter your email and password to continue</p>
                        <form className="signup-form" onSubmit={handleLogin}>
                            <div className="form-group">
                                <label className="form-label">Email address:</label>
                                <input type="email" className="form-input" placeholder="admin@example.com" required />
                            </div>
                            <div className="form-group">
                                <div className="password-header">
                                    <label className="form-label">Password</label>
                                    <a className="forget-password">Forget Password?</a>
                                </div>
                                <input type="password" className="form-input" placeholder="password" required />
                            </div>
                            <div className="terms-checkbox">
                                <input type="checkbox" id="remember" className="checkbox-input" />
                                <label htmlFor="remember" className="checkbox-label">Remember Password</label>
                            </div>
                            <button type="submit" className="signup-button">Sign In</button>
                            <div className="login-section">
                                <span className="login-text">Don't have an account?</span>
                                <a onClick={() => setPage('create')} className="login-link">Create Account</a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

const CreateAccountPage = ({ setPage }) => {
    const handleSignUp = (e) => {
        e.preventDefault();
        alert('Akun berhasil dibuat! Silakan login.');
        setPage('login');
    };
    
    return (
        <div className="create-account-page">
            <div className="main-background">
                <BackgroundShapes />
                <div className="signup-container">
                    <div className="signup-card">
                        <h1 className="signup-title">Create an Account</h1>
                        <p className="signup-subtitle">Create an account to continue</p>
                        <form className="signup-form" onSubmit={handleSignUp}>
                            <div className="form-group">
                                <label className="form-label">Email address:</label>
                                <input type="email" className="form-input" placeholder="user@example.com" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Username</label>
                                <input type="text" className="form-input" placeholder="Username" required />
                            </div>
                            <div className="form-group">
                                <div className="password-header">
                                    <label className="form-label">Password</label>
                                </div>
                                <input type="password" className="form-input" placeholder="••••••" required />
                            </div>
                             <div className="terms-checkbox">
                                <input type="checkbox" id="terms" className="checkbox-input" defaultChecked required />
                                <label htmlFor="terms" className="checkbox-label">I accept terms and conditions</label>
                            </div>
                            <button type="submit" className="signup-button">Sign Up</button>
                            <div className="login-section">
                                <span className="login-text">Already have an account?</span>
                                <a onClick={() => setPage('login')} className="login-link">Login</a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Komponen Modal, Form, dan Konten Dasbor ---

const DeleteModal = ({ onConfirm, onCancel }) => (
    <div className="modal-overlay">
        <div className="modal-content">
            <h3>Konfirmasi Hapus</h3>
            <p>Apakah Anda yakin ingin menghapus data ini?</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
                <button onClick={onCancel} className="btn btn-cancel">Batal</button>
                <button onClick={onConfirm} className="btn btn-delete">Hapus</button>
            </div>
        </div>
    </div>
);

const LembagaForm = ({ item, onSave, onCancel }) => {
    const [formData, setFormData] = useState(
        item || { nama: '', alamat: '', email: '' }
    );

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
         <div className="form-container">
            <h2 style={{ marginBottom: '30px' }}>{item ? 'Edit Data Lembaga' : 'Tambah Lembaga Baru'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-field">
                    <label>Nama Lembaga</label>
                    <input type="text" name="nama" value={formData.nama} onChange={handleChange} required />
                </div>
                <div className="form-field">
                    <label>Alamat</label>
                    <input type="text" name="alamat" value={formData.alamat} onChange={handleChange} required />
                </div>
                <div className="form-field">
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="btn-group">
                    <button type="button" onClick={onCancel} className="btn btn-cancel">Batal</button>
                    <button type="submit" className="btn btn-add">{item ? 'Simpan' : 'Tambah'}</button>
                </div>
            </form>
        </div>
    );
};

const PenilaianForm = ({ item, onSave, onCancel }) => {
    const [scores, setScores] = useState({
        nilai1: item.nilai1 !== null ? item.nilai1 : 0,
        nilai2: item.nilai2 !== null ? item.nilai2 : 0,
        nilai3: item.nilai3 !== null ? item.nilai3 : 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setScores(prev => ({ ...prev, [name]: Number(value) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...item, ...scores });
    };

    return (
        <div className="form-container">
            <h2 style={{ marginBottom: '20px' }}>Edit Penilaian</h2>
            <h3 style={{ marginBottom: '30px', color: '#555' }}>{item.nama}</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-col">
                         <div className="form-field">
                            <label>Nilai 1</label>
                            <input type="number" name="nilai1" value={scores.nilai1} onChange={handleChange} required min="0" max="10" />
                         </div>
                    </div>
                    <div className="form-col">
                         <div className="form-field">
                            <label>Nilai 2</label>
                            <input type="number" name="nilai2" value={scores.nilai2} onChange={handleChange} required min="0" max="10" />
                         </div>
                    </div>
                     <div className="form-col">
                         <div className="form-field">
                            <label>Nilai 3</label>
                            <input type="number" name="nilai3" value={scores.nilai3} onChange={handleChange} required min="0" max="10" />
                         </div>
                    </div>
                </div>
                <div className="btn-group">
                    <button type="button" onClick={onCancel} className="btn btn-cancel">Batal</button>
                    <button type="submit" className="btn btn-add">Simpan Nilai</button>
                </div>
            </form>
        </div>
    );
};

const DashboardContent = ({ data }) => {
    const calculateFinalScore = (item) => {
        if (item.nilai1 === null || item.nilai2 === null || item.nilai3 === null) {
            return null;
        }
        return Math.round(((item.nilai1 + item.nilai2 + item.nilai3) / 3) * 10);
    };

    const sortedData = [...data].sort((a, b) => {
        const scoreA = calculateFinalScore(a);
        const scoreB = calculateFinalScore(b);

        if (scoreA === null && scoreB !== null) return 1;
        if (scoreA !== null && scoreB === null) return -1;
        if (scoreA === null && scoreB === null) return 0;

        return scoreB - scoreA;
    });

    let rankCounter = 0;

    return (
        <div className="table-container">
            <table className="table">
                <thead><tr><th>No</th><th>Nama Lembaga</th><th>Nilai</th><th>Ranking</th></tr></thead>
                <tbody>
                    {sortedData.map((item, index) => {
                        const finalScore = calculateFinalScore(item);
                        if(finalScore !== null) {
                            rankCounter++;
                        }
                        return (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.nama}</td>
                                <td>
                                    {finalScore !== null ? finalScore : (
                                        <span style={{ fontStyle: 'italic', color: '#888' }}>
                                            (belum dilakukan penilaian/sedang ditinjau)
                                        </span>
                                    )}
                                </td>
                                <td>{finalScore !== null ? rankCounter : '-'}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    );
};

const LembagaContent = ({ data, onAdd, onEdit, onDelete }) => (
    <div>
        <div className="table-container">
            <table className="table">
                <thead><tr><th>No</th><th>Nama Lembaga</th><th>Alamat</th><th>Email</th><th>Aksi</th></tr></thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.nama}</td>
                            <td>{item.alamat}</td>
                            <td>{item.email}</td>
                            <td>
                                <div className="btn-group" style={{justifyContent: 'flex-start', marginTop: 0}}>
                                    <button onClick={() => onEdit(item)} className="btn btn-edit">Edit</button>
                                    <button onClick={() => onDelete(item)} className="btn btn-delete">Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className="btn-group" style={{justifyContent: 'flex-start', marginTop: '20px'}}>
            <button onClick={onAdd} className="btn btn-add">Tambah Lembaga</button>
        </div>
    </div>
);

const PenilaianContent = ({ data, onEdit }) => (
     <div className="table-container">
        <table className="table">
            <thead><tr><th>No</th><th>Nama Lembaga</th><th>Nilai 1</th><th>Nilai 2</th><th>Nilai 3</th><th>Jumlah</th><th>Aksi</th></tr></thead>
            <tbody>
                {data.map((item, index) => {
                    const hasScore = item.nilai1 !== null;
                    return (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.nama}</td>
                            {hasScore ? (
                                <>
                                    <td>{item.nilai1}</td>
                                    <td>{item.nilai2}</td>
                                    <td>{item.nilai3}</td>
                                    <td>{item.nilai1 + item.nilai2 + item.nilai3}</td>
                                </>
                            ) : (
                                <td colSpan="4" style={{ textAlign: 'center', fontStyle: 'italic', color: '#888' }}>
                                    (belum dilakukan penilaian/sedang ditinjau)
                                </td>
                            )}
                            <td>
                                <button onClick={() => onEdit(item)} className="btn btn-edit">
                                    {hasScore ? 'Edit Nilai' : 'Lakukan Penilaian'}
                                </button>
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    </div>
);


// --- Komponen Dashboard Admin Utama ---
const AdminDashboardPage = ({ onLogout }) => {
    const [activeContent, setActiveContent] = useState('dashboard');
    const [isSidebarVisible, setSidebarVisible] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    
    // State untuk data utama
    const [data, setData] = useState([
        { id: 1, nama: 'Lembaga A', alamat: 'Jl. Merdeka 1', email: 'info@lembaga-a.com', nilai1: 8, nilai2: 9, nilai3: 10 },
        { id: 2, nama: 'Lembaga B', alamat: 'Jl. Sudirman 2', email: 'info@lembaga-b.com', nilai1: 7, nilai2: 8, nilai3: 9 },
        { id: 3, nama: 'Lembaga C', alamat: 'Jl. Pahlawan 3', email: 'info@lembaga-c.com', nilai1: 9, nilai2: 9, nilai3: 8 },
        { id: 4, nama: 'Lembaga D', alamat: 'Jl. Kebangsaan 4', email: 'info@lembaga-d.com', nilai1: null, nilai2: null, nilai3: null },
    ]);

    // State untuk mengontrol modal dan form
    const [view, setView] = useState('table'); // 'table', 'lembagaForm', 'penilaianForm'
    const [currentItem, setCurrentItem] = useState(null); // Item yang sedang diedit/dihapus
    const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);

    useEffect(() => {
        const handleResize = () => setSidebarVisible(window.innerWidth > 768);
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleSaveLembaga = (formData) => {
        if (formData.id) { // Edit
            setData(data.map(item => item.id === formData.id ? { ...item, ...formData } : item));
        } else { // Tambah
            const newLembaga = { ...formData, id: Date.now(), nilai1: null, nilai2: null, nilai3: null };
            setData([...data, newLembaga]);
        }
        setView('table');
        setCurrentItem(null);
    };

    const handleSavePenilaian = (formData) => {
        setData(data.map(item => item.id === formData.id ? formData : item));
        setView('table');
        setCurrentItem(null);
    };

    const handleDelete = () => {
        setData(data.filter(item => item.id !== currentItem.id));
        setDeleteModalVisible(false);
        setCurrentItem(null);
    };
    
    const filteredData = data.filter(item => 
        item.nama.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderContent = () => {
        if (view === 'lembagaForm') {
            return <LembagaForm item={currentItem} onSave={handleSaveLembaga} onCancel={() => { setView('table'); setCurrentItem(null); }} />;
        }
        if (view === 'penilaianForm') {
            return <PenilaianForm item={currentItem} onSave={handleSavePenilaian} onCancel={() => { setView('table'); setCurrentItem(null); }} />;
        }

        switch (activeContent) {
            case 'dashboard':
                return <DashboardContent data={filteredData} />;
            case 'lembaga':
                return <LembagaContent 
                            data={filteredData}
                            onAdd={() => { setCurrentItem(null); setView('lembagaForm'); }}
                            onEdit={(item) => { setCurrentItem(item); setView('lembagaForm'); }}
                            onDelete={(item) => { setCurrentItem(item); setDeleteModalVisible(true); }}
                        />;
            case 'penilaian':
                return <PenilaianContent 
                            data={filteredData}
                            onEdit={(item) => { setCurrentItem(item); setView('penilaianForm'); }}
                        />;
            default:
                return null;
        }
    };

    return (
        <div className="dashboard-layout">
             {isDeleteModalVisible && <DeleteModal onConfirm={handleDelete} onCancel={() => setDeleteModalVisible(false)} />}
            <div className={`sidebar ${isSidebarVisible ? 'show' : ''}`}>
                 <div className="logo"><span className="text-blue">Dash</span>Admin</div>
                 <div className="sidebar-divider"></div>
                 <div className="sidebar-menu">
                     {['dashboard', 'lembaga', 'penilaian'].map(item => (
                         <div 
                             key={item}
                             className={`sidebar-item ${activeContent === item ? 'active' : ''}`}
                             onClick={() => { setActiveContent(item); setView('table'); }}
                         >
                             {item.charAt(0).toUpperCase() + item.slice(1)}
                         </div>
                     ))}
                     <div className="sidebar-divider" style={{ margin: '50px 0 30px 0' }}></div>
                     <div className="sidebar-item" onClick={onLogout}>Log out</div>
                 </div>
            </div>
            <div className="main-content">
                <div className="top-bar">
                    <div className="menu-icon" onClick={() => setSidebarVisible(!isSidebarVisible)}>☰</div>
                    <div className="search-container">
                         <input 
                            type="text" 
                            className="search-input" 
                            placeholder="Cari berdasarkan nama lembaga..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                         />
                         <svg className="search-icon" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><g opacity="0.5"><path d="M9.69356 12.5352C12.4234 11.375 13.6959 8.22157 12.5357 5.49173C11.3756 2.7619 8.22212 1.48941 5.49228 2.64957C2.76244 3.80972 1.48996 6.96318 2.65011 9.69302C3.81027 12.4229 6.96373 13.6953 9.69356 12.5352Z" stroke="black" strokeWidth="1.2"/><path d="M11.3902 11.3896L15.5556 15.5556" stroke="black" strokeWidth="1.2"/></g></svg>
                    </div>
                </div>
                <div className="content-area">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};


// --- Komponen Aplikasi Utama ---
export default function App() {
    const [currentPage, setCurrentPage] = useState('login'); // 'login', 'create', 'dashboard'
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = () => {
        setIsAuthenticated(true);
        setCurrentPage('dashboard');
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentPage('login');
    };

    const renderPage = () => {
        if (isAuthenticated) {
            return <AdminDashboardPage onLogout={handleLogout} />;
        }
        switch (currentPage) {
            case 'login':
                return <LoginPage setPage={setCurrentPage} onLogin={handleLogin} />;
            case 'create':
                return <CreateAccountPage setPage={setCurrentPage} />;
            default:
                return <LoginPage setPage={setCurrentPage} onLogin={handleLogin} />;
        }
    };

    return (
        <>
            <GlobalStyles />
            <link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
            {renderPage()}
        </>
    );
}

