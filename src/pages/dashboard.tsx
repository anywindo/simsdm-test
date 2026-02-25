import * as React from 'react';
import { useAuth } from '@/hooks/use-auth';
import { UserRole } from '@/types/roles';
import DashboardGuru from '@/features/dashboard/pages/dashboard-guru';
import DashboardAdmin from '@/features/dashboard/pages/dashboard-admin';
import DashboardKepsek from '@/features/dashboard/pages/dashboard-kepsek';
import DashboardYayasan from '@/features/dashboard/pages/dashboard-yayasan';

/**
 * Role-based dashboard dispatch page.
 * Renders the appropriate dashboard based on user's active role.
 */
export default function DashboardPage() {
    const { activeRole } = useAuth();

    const dashboardMap: Record<UserRole, React.ComponentType> = {
        [UserRole.ADMIN]: DashboardAdmin,
        [UserRole.OPERATOR]: DashboardAdmin,
        [UserRole.GURU]: DashboardGuru,
        [UserRole.WAKA_KURIKULUM]: DashboardGuru, // Extended guru dashboard
        [UserRole.KEPALA_SEKOLAH]: DashboardKepsek,
        [UserRole.TENDIK]: DashboardGuru,
        [UserRole.WALI_KELAS]: DashboardGuru,
        [UserRole.YAYASAN]: DashboardYayasan,
    };

    const DashboardComponent = activeRole ? dashboardMap[activeRole] : DashboardGuru;

    return <DashboardComponent />;
}
