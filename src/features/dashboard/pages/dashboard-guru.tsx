import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { StatsCard } from '../components/stats-card';
import { AttendanceWidget } from '../components/attendance-widget';
import { RadarChartPKG } from '../components/radar-chart-pkg';
import { PendingTasksTable } from '../components/pending-tasks-table';
import { BookOpen, Award, FileCheck } from 'lucide-react';

export default function DashboardGuru() {
    return (
        <AppShell title="Dashboard" description="Selamat datang kembali, Guru.">
            {/* Layer 1: Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6">
                <AttendanceWidget status="hadir" jamMasuk="07:15" />
                <StatsCard
                    title="Jurnal Pending"
                    value={2}
                    description="Menunggu validasi Waka Kurikulum"
                    icon={BookOpen}
                    variant="warning"
                />
                <StatsCard
                    title="Skor PKG Terkini"
                    value="83.8"
                    description="Rata-rata 4 pilar kompetensi"
                    icon={Award}
                    variant="primary"
                    trend={{ value: 2.5, label: 'dari semester lalu' }}
                />
            </div>

            {/* Layer 2: Data Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <RadarChartPKG />
                <StatsCard
                    title="Evaluasi Diri"
                    value="75%"
                    description="15 dari 20 indikator telah diisi"
                    icon={FileCheck}
                    variant="success"
                    className="flex items-center"
                />
            </div>

            {/* Layer 3: Actionable Data Tables */}
            <PendingTasksTable />
        </AppShell>
    );
}
