import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { StatsCard } from '../components/stats-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, UserCheck, UserX, AlertTriangle, Bell, FileWarning } from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from 'recharts';

const absensiData = [
    { bulan: 'Sep', sakit: 5, izin: 8, cuti: 2 },
    { bulan: 'Okt', sakit: 3, izin: 6, cuti: 1 },
    { bulan: 'Nov', sakit: 7, izin: 4, cuti: 3 },
    { bulan: 'Des', sakit: 4, izin: 10, cuti: 5 },
    { bulan: 'Jan', sakit: 6, izin: 7, cuti: 2 },
    { bulan: 'Feb', sakit: 2, izin: 5, cuti: 1 },
];

const arsipData = [
    { id: 1, nama: 'Budi Santoso', niy: 'NIY-001', dokumenKurang: ['KK', 'Ijazah S1'] },
    { id: 2, nama: 'Siti Aminah', niy: 'NIY-012', dokumenKurang: ['Akta Kelahiran'] },
    { id: 3, nama: 'Ahmad Fauzi', niy: 'NIY-023', dokumenKurang: ['KTP', 'KK', 'Sertifikat'] },
];

export default function DashboardAdmin() {
    return (
        <AppShell title="Dashboard Administrator" description="Pusat kontrol kesehatan data & birokrasi institusi.">
            {/* Layer 1: Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                <StatsCard title="Total Pegawai Aktif" value={75} icon={Users} variant="primary" />
                <StatsCard
                    title="Guru Tetap (GTY)"
                    value={40}
                    icon={UserCheck}
                    variant="success"
                    description="53% dari total"
                />
                <StatsCard
                    title="Guru Kontrak"
                    value={15}
                    icon={UserX}
                    variant="warning"
                />
                <StatsCard
                    title="Tendik"
                    value={20}
                    icon={Users}
                    description="Tetap + Kontrak"
                />
            </div>

            {/* Layer 2: Absence Risk Chart */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <AlertTriangle className="h-5 w-5 text-secondary" strokeWidth={1.5} />
                        Analitik Absensi Berbasis Risiko
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={absensiData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                                <XAxis dataKey="bulan" tick={{ fontSize: 13, fontFamily: 'Roboto' }} />
                                <YAxis tick={{ fontSize: 12, fontFamily: 'Roboto' }} />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="sakit" name="Sakit" fill="#C62828" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="izin" name="Izin" fill="#EDA60F" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="cuti" name="Cuti" fill="#265F9C" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            {/* Layer 3: Archive Compliance Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <FileWarning className="h-5 w-5 text-destructive" strokeWidth={1.5} />
                        Pemantauan Kepatuhan Arsip
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>NIY</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Dokumen Belum Lengkap</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {arsipData.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell className="font-mono text-sm">{row.niy}</TableCell>
                                    <TableCell className="font-medium">{row.nama}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {row.dokumenKurang.map((doc) => (
                                                <Badge key={doc} variant="destructive">
                                                    {doc}
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">
                                            <Bell className="mr-1 h-3.5 w-3.5" />
                                            Ingatkan
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AppShell>
    );
}
