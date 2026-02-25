import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Search, Eye, Pencil, Trash2, CreditCard } from 'lucide-react';
import { useDebounce } from '@/hooks/use-debounce';
import type { Pegawai, StatusKepegawaian } from '@/types/pegawai';

// Mock data
const mockPegawai: Pegawai[] = [
    { id: 1, niy: 'NIY-001', nama: 'Budi Santoso, S.Pd.', email: 'budi@institusi.ac.id', no_telepon: '081234567890', tempat_lahir: 'Yogyakarta', tanggal_lahir: '1985-03-15', jenis_kelamin: 'L', alamat: 'Jl. Kaliurang KM 5', foto_url: null, status_kepegawaian: 'GTY', jabatan_struktural: 'Guru', tanggal_masuk: '2010-07-01', tanggal_keluar: null, is_active: true, created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 2, niy: 'NIY-012', nama: 'Siti Aminah, S.Pd.', email: 'siti@institusi.ac.id', no_telepon: '081234567891', tempat_lahir: 'Sleman', tanggal_lahir: '1990-08-22', jenis_kelamin: 'P', alamat: 'Jl. Magelang KM 3', foto_url: null, status_kepegawaian: 'GTY', jabatan_struktural: 'Waka Kurikulum', tanggal_masuk: '2015-07-01', tanggal_keluar: null, is_active: true, created_at: '2024-01-01', updated_at: '2024-01-01' },
    { id: 3, niy: 'NIY-023', nama: 'Ahmad Fauzi', email: 'ahmad@institusi.ac.id', no_telepon: '081234567892', tempat_lahir: 'Bantul', tanggal_lahir: '1988-12-10', jenis_kelamin: 'L', alamat: 'Jl. Parangtritis KM 8', foto_url: null, status_kepegawaian: 'Kontrak', jabatan_struktural: 'Staff TU', tanggal_masuk: '2020-01-01', tanggal_keluar: null, is_active: true, created_at: '2024-01-01', updated_at: '2024-01-01' },
];

const statusBadge: Record<StatusKepegawaian, React.ReactNode> = {
    GTY: <Badge variant="success">GTY</Badge>,
    Kontrak: <Badge variant="accent">Kontrak</Badge>,
    Tendik_Tetap: <Badge variant="default">Tendik Tetap</Badge>,
    Tendik_Kontrak: <Badge variant="secondary">Tendik Kontrak</Badge>,
};

export default function PegawaiListPage() {
    const [search, setSearch] = React.useState('');
    const [statusFilter, setStatusFilter] = React.useState<string>('all');
    const [deleteTarget, setDeleteTarget] = React.useState<Pegawai | null>(null);
    const debouncedSearch = useDebounce(search, 300);

    const filtered = React.useMemo(() => {
        return mockPegawai.filter((p) => {
            const matchSearch = debouncedSearch
                ? p.nama.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                p.niy.toLowerCase().includes(debouncedSearch.toLowerCase())
                : true;
            const matchStatus = statusFilter === 'all' || p.status_kepegawaian === statusFilter;
            return matchSearch && matchStatus;
        });
    }, [debouncedSearch, statusFilter]);

    return (
        <AppShell
            title="Data Pegawai"
            description="Kelola data tenaga pendidik dan kependidikan."
            headerActions={
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Pegawai
                </Button>
            }
        >
            {/* Filters */}
            <Card className="mb-6">
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Cari nama atau NIY..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-48">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            <SelectItem value="GTY">GTY</SelectItem>
                            <SelectItem value="Kontrak">Kontrak</SelectItem>
                            <SelectItem value="Tendik_Tetap">Tendik Tetap</SelectItem>
                            <SelectItem value="Tendik_Kontrak">Tendik Kontrak</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {/* DataGrid */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>NIY</TableHead>
                                <TableHead>Nama</TableHead>
                                <TableHead>Jabatan</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((pegawai) => (
                                <TableRow key={pegawai.id}>
                                    <TableCell className="font-mono text-sm">{pegawai.niy}</TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{pegawai.nama}</p>
                                            <p className="text-xs text-muted-foreground">{pegawai.email}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">{pegawai.jabatan_struktural}</TableCell>
                                    <TableCell>{statusBadge[pegawai.status_kepegawaian]}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center justify-end gap-1">
                                            <Button variant="ghost" size="icon" title="Lihat Detail">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" title="Edit">
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" title="ID Card">
                                                <CreditCard className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                title="Hapus"
                                                onClick={() => setDeleteTarget(pegawai)}
                                            >
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Delete Confirmation Modal */}
            <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Konfirmasi Penghapusan</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin menghapus data <strong>{deleteTarget?.nama}</strong>?
                            Tindakan ini tidak dapat dibatalkan.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteTarget(null)}>
                            Batal
                        </Button>
                        <Button variant="destructive" onClick={() => setDeleteTarget(null)}>
                            Ya, Hapus Data
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AppShell>
    );
}
