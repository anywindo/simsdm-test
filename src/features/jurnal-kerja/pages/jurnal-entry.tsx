import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { useAuth } from '@/hooks/use-auth';
import { UserRole } from '@/types/roles';
import { JurnalMengajarForm } from '../components/jurnal-mengajar-form';
import { JurnalKaryawanChecklist } from '../components/jurnal-karyawan-checklist';

/**
 * Jurnal entry page — adapts form based on user's active role.
 * Guru → Jurnal Mengajar (textareas + dropdowns)
 * Tendik → Jurnal Karyawan (checklist)
 * Waka/Wali Kelas → Jurnal Mengajar variant
 */
export default function JurnalEntryPage() {
    const { activeRole } = useAuth();

    const renderForm = () => {
        switch (activeRole) {
            case UserRole.TENDIK:
                return <JurnalKaryawanChecklist />;
            case UserRole.GURU:
            case UserRole.WAKA_KURIKULUM:
            case UserRole.WALI_KELAS:
            default:
                return <JurnalMengajarForm />;
        }
    };

    return (
        <AppShell
            title="Jurnal Kerja Harian"
            description={`Isi jurnal aktivitas harian ${new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`}
        >
            {renderForm()}
        </AppShell>
    );
}
