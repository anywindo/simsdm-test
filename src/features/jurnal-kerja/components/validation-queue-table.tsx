import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2, XCircle, Eye, ClipboardCheck } from 'lucide-react';

interface JurnalEntry {
    id: number;
    nama: string;
    jenis: 'Mengajar' | 'Karyawan' | 'Manajemen';
    tanggal: string;
    mapel?: string;
    kelas?: string;
    status: 'Menunggu_Validasi';
}

const mockEntries: JurnalEntry[] = [
    { id: 1, nama: 'Budi Santoso', jenis: 'Mengajar' as const, tanggal: '24 Feb 2026', mapel: 'Matematika', kelas: 'X-A', status: 'Menunggu_Validasi' },
    { id: 2, nama: 'Siti Aminah', jenis: 'Mengajar' as const, tanggal: '24 Feb 2026', mapel: 'Bahasa Inggris', kelas: 'XI-IPA-1', status: 'Menunggu_Validasi' },
    { id: 3, nama: 'Ahmad Fauzi', jenis: 'Karyawan' as const, tanggal: '24 Feb 2026', status: 'Menunggu_Validasi' },
    { id: 4, nama: 'Dewi Rahayu', jenis: 'Manajemen' as const, tanggal: '23 Feb 2026', status: 'Menunggu_Validasi' },
];

export function ValidationQueueTable() {
    const [rejectTarget, setRejectTarget] = React.useState<JurnalEntry | null>(null);
    const [rejectNote, setRejectNote] = React.useState('');

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                        <ClipboardCheck className="h-5 w-5 text-primary" strokeWidth={1.5} />
                        Antrean Validasi Jurnal
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama</TableHead>
                                <TableHead>Jenis</TableHead>
                                <TableHead>Detail</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockEntries.map((entry) => (
                                <TableRow key={entry.id}>
                                    <TableCell className="font-medium">{entry.nama}</TableCell>
                                    <TableCell>
                                        <Badge variant={entry.jenis === 'Mengajar' ? 'default' : entry.jenis === 'Karyawan' ? 'secondary' : 'accent'}>
                                            {entry.jenis}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {entry.mapel ? `${entry.mapel} — ${entry.kelas}` : '—'}
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{entry.tanggal}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-1">
                                            <Button variant="ghost" size="icon" title="Lihat Detail">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" title="Setujui" className="text-success hover:text-success">
                                                <CheckCircle2 className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                title="Tolak / Revisi"
                                                className="text-destructive hover:text-destructive"
                                                onClick={() => setRejectTarget(entry)}
                                            >
                                                <XCircle className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Reject/Revision Modal */}
            <Dialog open={!!rejectTarget} onOpenChange={() => { setRejectTarget(null); setRejectNote(''); }}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Kembalikan untuk Revisi</DialogTitle>
                        <DialogDescription>
                            Jurnal <strong>{rejectTarget?.nama}</strong> akan dikembalikan untuk direvisi.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                        <Label>Catatan untuk Penulis</Label>
                        <Textarea
                            placeholder="Berikan catatan revisi yang jelas..."
                            value={rejectNote}
                            onChange={(e) => setRejectNote(e.target.value)}
                        />
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => { setRejectTarget(null); setRejectNote(''); }}>
                            Batal
                        </Button>
                        <Button variant="destructive" onClick={() => { setRejectTarget(null); setRejectNote(''); }}>
                            Kembalikan
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
