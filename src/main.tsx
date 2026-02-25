import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import '@/css/app.css';

// Import pages statically since it's an SPA
import Login from './pages/auth/login';
import Dashboard from './pages/dashboard';
import DataPegawai from './pages/data-pegawai/index';
import PresensiKiosk from './pages/presensi/kiosk';
import JurnalEntry from './pages/jurnal/entry';
import JurnalValidation from './pages/jurnal/validation';
import EvaluasiDiri from './pages/penilaian/evaluasi-diri';
import BuktiKinerja from './pages/penilaian/bukti-kinerja';
import PengembanganDiri from './pages/pengembangan/index';
import UnderConstruction from './pages/under-construction';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <HashRouter>
            <Routes>
                {/* Public */}
                <Route path="/login" element={<Login />} />

                {/* Protected-ish routes mapped to existing paths */}
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/data-pegawai" element={<DataPegawai />} />

                {/* Presensi */}
                <Route path="/presensi" element={<Navigate to="/presensi/kiosk" />} />
                <Route path="/presensi/kiosk" element={<PresensiKiosk />} />
                <Route path="/presensi/pengajuan" element={<UnderConstruction />} />

                {/* Jurnal Kerja */}
                <Route path="/jurnal" element={<Navigate to="/jurnal/entry" />} />
                <Route path="/jurnal/entry" element={<JurnalEntry />} />
                <Route path="/jurnal/validasi" element={<JurnalValidation />} />

                {/* Penilaian Kinerja */}
                <Route path="/penilaian" element={<Navigate to="/penilaian/evaluasi-diri" />} />
                <Route path="/penilaian/evaluasi-diri" element={<EvaluasiDiri />} />
                <Route path="/penilaian/peer-review" element={<UnderConstruction />} />
                <Route path="/penilaian/bukti-kinerja" element={<BuktiKinerja />} />

                {/* Pengembangan Diri */}
                <Route path="/pengembangan" element={<PengembanganDiri />} />

                {/* Settings */}
                <Route path="/settings" element={<UnderConstruction />} />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </HashRouter>
    </React.StrictMode>
);
