import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Clock, AlertTriangle, FileText, Upload } from 'lucide-react';

interface PendingTask {
    id: number;
    type: 'jurnal_ditolak' | 'bukti_kinerja' | 'evaluasi_diri' | 'presensi';
    title: string;
    description: string;
    deadline?: string;
    priority: 'high' | 'medium' | 'low';
}

// Mock data
const mockTasks: PendingTask[] = [
    {
        id: 1,
        type: 'bukti_kinerja',
        title: 'Unggah Bukti Kinerja – Pedagogik',
        description: '3 indikator belum memiliki bukti',
        priority: 'high',
    },
    {
        id: 2,
        type: 'jurnal_ditolak',
        title: 'Jurnal Mengajar 20 Feb – Revisi',
        description: 'Ditolak oleh Waka: "Lengkapi deskripsi kendala"',
        priority: 'high',
    },
    {
        id: 3,
        type: 'evaluasi_diri',
        title: 'Evaluasi Diri Semester Ganjil',
        description: 'Deadline: 28 Februari 2026',
        deadline: '2026-02-28',
        priority: 'medium',
    },
];

const typeIcons: Record<PendingTask['type'], React.ReactNode> = {
    jurnal_ditolak: <FileText className="h-4 w-4 text-destructive" />,
    bukti_kinerja: <Upload className="h-4 w-4 text-secondary" />,
    evaluasi_diri: <Clock className="h-4 w-4 text-primary" />,
    presensi: <AlertTriangle className="h-4 w-4 text-secondary" />,
};

const priorityBadges: Record<PendingTask['priority'], React.ReactNode> = {
    high: <Badge variant="destructive">Urgent</Badge>,
    medium: <Badge variant="accent">Segera</Badge>,
    low: <Badge variant="muted">Normal</Badge>,
};

export function PendingTasksTable() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <AlertTriangle className="h-5 w-5 text-secondary" strokeWidth={1.5} />
                    Antrean Pekerjaan Tertunda
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Tugas</TableHead>
                            <TableHead>Keterangan</TableHead>
                            <TableHead>Prioritas</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockTasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        {typeIcons[task.type]}
                                        <span className="font-medium">{task.title}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">
                                    {task.description}
                                </TableCell>
                                <TableCell>{priorityBadges[task.priority]}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm">
                                        Kerjakan
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
