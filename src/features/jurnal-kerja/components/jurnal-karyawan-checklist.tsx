import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/ui/file-dropzone';
import { ClipboardList, Save } from 'lucide-react';
import type { ProgramKerjaItem } from '@/types/jurnal';

/**
 * Jurnal Karyawan (Tendik) — checklist-based, NOT free-text.
 * Per spec: renders program kerja harian as checkboxes, no textarea.
 */

// Mock program kerja data (normally fetched from API per jabatan)
const mockProgramKerja: ProgramKerjaItem[] = [
    { id: 1, jabatan: 'Staff TU', deskripsi: 'Memeriksa surat masuk dan keluar', is_completed: false },
    { id: 2, jabatan: 'Staff TU', deskripsi: 'Mengarsipkan dokumen presensi harian', is_completed: false },
    { id: 3, jabatan: 'Staff TU', deskripsi: 'Memperbarui data inventaris barang', is_completed: false },
    { id: 4, jabatan: 'Staff TU', deskripsi: 'Mengelola pengadaan ATK bulanan', is_completed: false },
    { id: 5, jabatan: 'Staff TU', deskripsi: 'Membuat laporan keuangan harian', is_completed: false },
    { id: 6, jabatan: 'Staff TU', deskripsi: 'Menyiapkan ruang rapat jika diperlukan', is_completed: false },
    { id: 7, jabatan: 'Staff TU', deskripsi: 'Mengecek dan menindaklanjuti email institusi', is_completed: false },
];

export function JurnalKaryawanChecklist() {
    const [items, setItems] = React.useState<ProgramKerjaItem[]>(mockProgramKerja);
    const [files, setFiles] = React.useState<File[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);

    const toggleItem = (id: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, is_completed: !item.is_completed } : item,
            ),
        );
    };

    const completedCount = items.filter((i) => i.is_completed).length;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        console.log('Submitting jurnal karyawan:', items, files);
        setTimeout(() => setIsLoading(false), 1500);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <ClipboardList className="h-5 w-5 text-primary" strokeWidth={1.5} />
                    Jurnal Harian Karyawan
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Centang pekerjaan yang telah diselesaikan hari ini ({completedCount}/{items.length})
                </p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Progress bar */}
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all duration-300"
                            style={{ width: `${(completedCount / items.length) * 100}%` }}
                        />
                    </div>

                    {/* Checklist items */}
                    <div className="space-y-3">
                        {items.map((item) => (
                            <label
                                key={item.id}
                                className="flex items-start gap-3 rounded-md border p-3 transition-colors duration-[var(--transition-fast)] hover:bg-muted/50 cursor-pointer"
                            >
                                <Checkbox
                                    checked={item.is_completed}
                                    onCheckedChange={() => toggleItem(item.id)}
                                    className="mt-0.5"
                                />
                                <span
                                    className={`text-sm ${item.is_completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}
                                >
                                    {item.deskripsi}
                                </span>
                            </label>
                        ))}
                    </div>

                    {/* Optional photo upload */}
                    <div className="space-y-2">
                        <Label>Dokumentasi (Opsional)</Label>
                        <FileDropzone
                            onFilesSelected={(newFiles) => setFiles((prev) => [...prev, ...newFiles])}
                            files={files}
                            onRemoveFile={(i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                            acceptedTypes="image"
                            label="Seret foto dokumentasi ke sini (opsional)"
                        />
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" loading={isLoading}>
                            <Save className="mr-2 h-4 w-4" />
                            Simpan Jurnal
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
