import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { StatsCard } from '@/features/dashboard/components/stats-card';
import { GraduationCap, Award, Trophy, ExternalLink } from 'lucide-react';

interface PelatihanRecord {
    id: number;
    nama: string;
    penyelenggara: string;
    jenis: 'Seminar' | 'Workshop' | 'Sertifikasi' | 'Pelatihan';
    tanggal: string;
    durasi: string;
    sertifikat: boolean;
    poin: number;
}

const mockPelatihan: PelatihanRecord[] = [
    { id: 1, nama: 'Workshop Kurikulum Merdeka', penyelenggara: 'Kemendikbud', jenis: 'Workshop', tanggal: '15 Jan 2026', durasi: '3 hari', sertifikat: true, poin: 15 },
    { id: 2, nama: 'Seminar Nasional Pendidikan Inklusif', penyelenggara: 'FKIP UGM', jenis: 'Seminar', tanggal: '20 Nov 2025', durasi: '1 hari', sertifikat: true, poin: 5 },
    { id: 3, nama: 'Pelatihan Google Workspace for Education', penyelenggara: 'Google', jenis: 'Sertifikasi', tanggal: '10 Okt 2025', durasi: '5 hari', sertifikat: true, poin: 20 },
    { id: 4, nama: 'Workshop Penilaian Berbasis Kompetensi', penyelenggara: 'LPMP DIY', jenis: 'Workshop', tanggal: '5 Sep 2025', durasi: '2 hari', sertifikat: false, poin: 10 },
];

const jenisBadge: Record<PelatihanRecord['jenis'], React.ReactNode> = {
    Seminar: <Badge variant="default">Seminar</Badge>,
    Workshop: <Badge variant="accent">Workshop</Badge>,
    Sertifikasi: <Badge variant="success">Sertifikasi</Badge>,
    Pelatihan: <Badge variant="secondary">Pelatihan</Badge>,
};

export default function PengembanganDiriPage() {
    const totalPoin = mockPelatihan.reduce((acc, p) => acc + p.poin, 0);
    const totalSertifikat = mockPelatihan.filter((p) => p.sertifikat).length;

    return (
        <AppShell title="Pengembangan Diri" description="Riwayat pelatihan dan poin apresiasi profesional.">
            {/* Summary stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
                <StatsCard
                    title="Total Poin"
                    value={totalPoin}
                    description="Poin apresiasi dari seluruh pelatihan"
                    icon={Trophy}
                    variant="primary"
                />
                <StatsCard
                    title="Pelatihan Diikuti"
                    value={mockPelatihan.length}
                    description="Semester ini"
                    icon={GraduationCap}
                    variant="success"
                />
                <StatsCard
                    title="Sertifikat Diperoleh"
                    value={totalSertifikat}
                    icon={Award}
                    variant="warning"
                />
            </div>

            {/* Training history table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <GraduationCap className="h-5 w-5 text-primary" strokeWidth={1.5} />
                        Riwayat Pelatihan
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama Pelatihan</TableHead>
                                <TableHead>Penyelenggara</TableHead>
                                <TableHead>Jenis</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Durasi</TableHead>
                                <TableHead className="text-center">Sertifikat</TableHead>
                                <TableHead className="text-right">Poin</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockPelatihan.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell className="font-medium">{record.nama}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{record.penyelenggara}</TableCell>
                                    <TableCell>{jenisBadge[record.jenis]}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{record.tanggal}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{record.durasi}</TableCell>
                                    <TableCell className="text-center">
                                        {record.sertifikat ? (
                                            <Badge variant="success">✓</Badge>
                                        ) : (
                                            <Badge variant="muted">—</Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right font-mono font-medium">{record.poin}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AppShell>
    );
}
