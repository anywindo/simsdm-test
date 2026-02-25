import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { StatsCard } from '../components/stats-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, FileCheck, ClipboardCheck, Activity } from 'lucide-react';

const approvalQueue = [
    { id: 1, type: 'Jurnal Harian', nama: 'Siti Aminah', tanggal: '24 Feb 2026', validatedBy: 'Waka Kurikulum' },
    { id: 2, type: 'Pengajuan Cuti', nama: 'Ahmad Fauzi', tanggal: '23 Feb 2026', validatedBy: 'Operator' },
    { id: 3, type: 'Evaluasi Diri', nama: 'Budi Santoso', tanggal: '22 Feb 2026', validatedBy: 'Waka Kurikulum' },
    { id: 4, type: 'Jurnal Harian', nama: 'Dewi Rahayu', tanggal: '24 Feb 2026', validatedBy: 'Waka Kurikulum' },
];

const activityFeed = [
    { id: 1, nama: 'Budi Santoso', aksi: 'mengisi Jurnal Mengajar', waktu: '10 menit lalu' },
    { id: 2, nama: 'Siti Aminah', aksi: 'mengunggah Bukti Kinerja PKG', waktu: '25 menit lalu' },
    { id: 3, nama: 'Ahmad Fauzi', aksi: 'melakukan presensi via Kiosk', waktu: '1 jam lalu' },
    { id: 4, nama: 'Dewi Rahayu', aksi: 'mengirim Evaluasi Diri', waktu: '2 jam lalu' },
];

export default function DashboardKepsek() {
    const [selected, setSelected] = React.useState<number[]>([]);

    const toggleSelect = (id: number) => {
        setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
    };

    const toggleAll = () => {
        setSelected(selected.length === approvalQueue.length ? [] : approvalQueue.map((q) => q.id));
    };

    return (
        <AppShell title="Dashboard Kepala Sekolah" description="Pengawasan operasional & pengesahan final.">
            {/* Layer 1: Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
                <StatsCard title="Dokumen Menunggu" value={approvalQueue.length} icon={FileCheck} variant="warning" />
                <StatsCard title="Disahkan Hari Ini" value={12} icon={ClipboardCheck} variant="success" />
                <StatsCard title="Tingkat Kehadiran" value="94%" icon={Shield} variant="primary" trend={{ value: 1.2, label: 'vs bulan lalu' }} />
            </div>

            {/* Layer 2: Activity Feed */}
            <Card className="mb-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <Activity className="h-5 w-5 text-primary" strokeWidth={1.5} />
                        Aktivitas Terkini
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {activityFeed.map((item) => (
                            <li key={item.id} className="flex items-start gap-3 text-sm">
                                <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                <div>
                                    <span className="font-medium">{item.nama}</span>{' '}
                                    <span className="text-muted-foreground">{item.aksi}</span>
                                    <p className="text-xs text-text-disabled">{item.waktu}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            {/* Layer 3: Bulk Approval Queue */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <ClipboardCheck className="h-5 w-5 text-success" strokeWidth={1.5} />
                        Antrean Pengesahan Akhir
                    </CardTitle>
                    {selected.length > 0 && (
                        <Button size="sm" variant="success">
                            Sahkan {selected.length} Dokumen
                        </Button>
                    )}
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-12">
                                    <Checkbox
                                        checked={selected.length === approvalQueue.length}
                                        onCheckedChange={toggleAll}
                                    />
                                </TableHead>
                                <TableHead>Jenis Dokumen</TableHead>
                                <TableHead>Nama Pegawai</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Divalidasi Oleh</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {approvalQueue.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell>
                                        <Checkbox
                                            checked={selected.includes(row.id)}
                                            onCheckedChange={() => toggleSelect(row.id)}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{row.type}</Badge>
                                    </TableCell>
                                    <TableCell className="font-medium">{row.nama}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{row.tanggal}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{row.validatedBy}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AppShell>
    );
}
