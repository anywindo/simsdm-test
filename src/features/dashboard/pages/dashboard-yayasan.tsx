import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { StatsCard } from '../components/stats-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingDown, BarChart3, Percent } from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

const trendData = [
    { kuartal: 'Q1 2025', keterlambatan: 45 },
    { kuartal: 'Q2 2025', keterlambatan: 38 },
    { kuartal: 'Q3 2025', keterlambatan: 52 },
    { kuartal: 'Q4 2025', keterlambatan: 41 },
    { kuartal: 'Q1 2026', keterlambatan: 33 },
];

export default function DashboardYayasan() {
    return (
        <AppShell title="Dashboard Yayasan" description="Tinjauan kinerja makro institusi.">
            {/* Layer 1: Macro Stats - large numbers, no individual identity */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                <StatsCard
                    title="Total SDM Aktif"
                    value={75}
                    icon={Users}
                    variant="primary"
                />
                <StatsCard
                    title="Rerata Skor PKG"
                    value="83.8"
                    description="Seluruh tingkatan"
                    icon={BarChart3}
                    variant="success"
                    trend={{ value: 2.1, label: 'vs semester lalu' }}
                />
                <StatsCard
                    title="Kehadiran Global"
                    value="94.2%"
                    description="Rata-rata semester berjalan"
                    icon={Percent}
                    variant="primary"
                />
                <StatsCard
                    title="Pemenuhan Evaluasi"
                    value="87%"
                    description="Evaluasi diri mandiri selesai"
                    icon={BarChart3}
                    variant="success"
                />
            </div>

            {/* Layer 2: Trend Line Chart */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <TrendingDown className="h-5 w-5 text-primary" strokeWidth={1.5} />
                        Tren Keterlambatan Presensi per Kuartal
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                                <XAxis dataKey="kuartal" tick={{ fontSize: 13, fontFamily: 'Roboto' }} />
                                <YAxis tick={{ fontSize: 12, fontFamily: 'Roboto' }} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="keterlambatan"
                                    name="Keterlambatan"
                                    stroke="#265F9C"
                                    strokeWidth={2.5}
                                    dot={{ r: 5, fill: '#265F9C' }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </AppShell>
    );
}
