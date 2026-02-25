import * as React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { FileDropzone } from '@/components/ui/file-dropzone';
import { BookOpen, Save } from 'lucide-react';

const jurnalMengajarSchema = z.object({
    mata_pelajaran: z.string().min(1, 'Mata pelajaran wajib dipilih'),
    kelas: z.string().min(1, 'Kelas wajib dipilih'),
    jam_ke: z.string().min(1, 'Jam ke wajib diisi'),
    materi: z.string().min(1, 'Materi wajib diisi'),
    kendala: z.string().min(1, 'Deskripsi kendala wajib diisi'),
    solusi: z.string().min(1, 'Solusi/resolusi wajib diisi'),
});

type JurnalMengajarFormValues = z.infer<typeof jurnalMengajarSchema>;

const mataPelajaran = ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'Fisika', 'Kimia', 'Biologi', 'Sejarah', 'Geografi', 'Ekonomi', 'Sosiologi', 'PKN', 'Pendidikan Agama', 'Seni Budaya', 'PJOK', 'Informatika'];
const kelasList = ['X-A', 'X-B', 'X-C', 'XI-IPA-1', 'XI-IPA-2', 'XI-IPS-1', 'XI-IPS-2', 'XII-IPA-1', 'XII-IPA-2', 'XII-IPS-1'];

export function JurnalMengajarForm() {
    const [files, setFiles] = React.useState<File[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<JurnalMengajarFormValues>({
        resolver: zodResolver(jurnalMengajarSchema),
    });

    const onSubmit = (data: JurnalMengajarFormValues) => {
        setIsLoading(true);
        // POST to API: saves journal + triggers presensi otomatis
        console.log('Submitting jurnal mengajar:', data, files);
        setTimeout(() => setIsLoading(false), 1500);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="h-5 w-5 text-primary" strokeWidth={1.5} />
                    Jurnal Mengajar
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {/* Mata Pelajaran */}
                        <div className="space-y-2">
                            <Label>Mata Pelajaran</Label>
                            <Controller
                                name="mata_pelajaran"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih mapel" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {mataPelajaran.map((mp) => (
                                                <SelectItem key={mp} value={mp}>{mp}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.mata_pelajaran && (
                                <p className="text-xs text-destructive">{errors.mata_pelajaran.message}</p>
                            )}
                        </div>

                        {/* Kelas */}
                        <div className="space-y-2">
                            <Label>Kelas</Label>
                            <Controller
                                name="kelas"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih kelas" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {kelasList.map((k) => (
                                                <SelectItem key={k} value={k}>{k}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.kelas && (
                                <p className="text-xs text-destructive">{errors.kelas.message}</p>
                            )}
                        </div>

                        {/* Jam Ke */}
                        <div className="space-y-2">
                            <Label htmlFor="jam_ke">Jam Ke</Label>
                            <Input id="jam_ke" placeholder="Contoh: 1-2" {...register('jam_ke')} />
                            {errors.jam_ke && (
                                <p className="text-xs text-destructive">{errors.jam_ke.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Materi */}
                    <div className="space-y-2">
                        <Label htmlFor="materi">Materi Pembelajaran</Label>
                        <Textarea id="materi" placeholder="Deskripsikan materi yang diajarkan hari ini..." {...register('materi')} />
                        {errors.materi && (
                            <p className="text-xs text-destructive">{errors.materi.message}</p>
                        )}
                    </div>

                    {/* Kendala */}
                    <div className="space-y-2">
                        <Label htmlFor="kendala">Kendala Lapangan</Label>
                        <Textarea id="kendala" placeholder="Deskripsikan kendala yang dihadapi selama KBM..." {...register('kendala')} />
                        {errors.kendala && (
                            <p className="text-xs text-destructive">{errors.kendala.message}</p>
                        )}
                    </div>

                    {/* Solusi */}
                    <div className="space-y-2">
                        <Label htmlFor="solusi">Solusi / Resolusi</Label>
                        <Textarea id="solusi" placeholder="Deskripsikan langkah resolusi yang diambil..." {...register('solusi')} />
                        {errors.solusi && (
                            <p className="text-xs text-destructive">{errors.solusi.message}</p>
                        )}
                    </div>

                    {/* Foto KBM (wajib) */}
                    <div className="space-y-2">
                        <Label>Dokumentasi KBM (Foto)</Label>
                        <FileDropzone
                            onFilesSelected={(newFiles) => setFiles((prev) => [...prev, ...newFiles])}
                            files={files}
                            onRemoveFile={(i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                            acceptedTypes="image"
                            label="Seret foto KBM ke sini, atau klik untuk memilih"
                        />
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" loading={isLoading}>
                            <Save className="mr-2 h-4 w-4" />
                            Simpan Jurnal & Presensi
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
