import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Save, Send } from 'lucide-react';
import type { IndikatorEvaluasi, KualifikasiPenilaian } from '@/types/penilaian';

// Mock indikator data
const mockIndikators: IndikatorEvaluasi[] = [
    { id: 1, pilar: 'Pedagogik', nomor: 1, deskripsi: 'Menguasai karakteristik peserta didik dari aspek fisik, moral, sosial, kultural, emosional, dan intelektual', nilai: null },
    { id: 2, pilar: 'Pedagogik', nomor: 2, deskripsi: 'Menguasai teori belajar dan prinsip-prinsip pembelajaran yang mendidik', nilai: null },
    { id: 3, pilar: 'Pedagogik', nomor: 3, deskripsi: 'Mengembangkan kurikulum yang terkait dengan mata pelajaran yang diampu', nilai: null },
    { id: 4, pilar: 'Pedagogik', nomor: 4, deskripsi: 'Menyelenggarakan pembelajaran yang mendidik', nilai: null },
    { id: 5, pilar: 'Profesional', nomor: 1, deskripsi: 'Menguasai materi, struktur, konsep, dan pola pikir keilmuan yang mendukung mata pelajaran', nilai: null },
    { id: 6, pilar: 'Profesional', nomor: 2, deskripsi: 'Mengembangkan keprofesionalan secara berkelanjutan dengan melakukan tindakan reflektif', nilai: null },
    { id: 7, pilar: 'Sosial', nomor: 1, deskripsi: 'Bersikap inklusif, bertindak objektif, serta tidak diskriminatif', nilai: null },
    { id: 8, pilar: 'Sosial', nomor: 2, deskripsi: 'Berkomunikasi secara efektif, empatik, dan santun dengan sesama pendidik', nilai: null },
    { id: 9, pilar: 'Kepribadian', nomor: 1, deskripsi: 'Bertindak sesuai dengan norma agama, hukum, sosial, dan kebudayaan nasional Indonesia', nilai: null },
    { id: 10, pilar: 'Kepribadian', nomor: 2, deskripsi: 'Menampilkan diri sebagai pribadi yang jujur, berakhlak mulia, dan teladan', nilai: null },
];

const pilars = ['Pedagogik', 'Profesional', 'Sosial', 'Kepribadian'] as const;
const kualifikasi: KualifikasiPenilaian[] = ['Baik', 'Cukup', 'Kurang'];

export default function EvaluasiDiriPage() {
    const [indikators, setIndikators] = React.useState<IndikatorEvaluasi[]>(mockIndikators);
    const [isLoading, setIsLoading] = React.useState(false);

    const updateNilai = (id: number, nilai: KualifikasiPenilaian) => {
        setIndikators((prev) =>
            prev.map((ind) => (ind.id === id ? { ...ind, nilai } : ind)),
        );
    };

    const filledCount = indikators.filter((i) => i.nilai !== null).length;
    const totalCount = indikators.length;

    const handleSaveDraft = () => {
        setIsLoading(true);
        console.log('Saving draft:', indikators);
        setTimeout(() => setIsLoading(false), 1000);
    };

    const handleSubmit = () => {
        if (filledCount < totalCount) {
            alert('Semua indikator harus diisi sebelum mengirim.');
            return;
        }
        console.log('Submitting evaluasi diri:', indikators);
    };

    return (
        <AppShell
            title="Evaluasi Diri"
            description="Penilaian mandiri akhir semester"
            headerActions={
                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleSaveDraft} loading={isLoading}>
                        <Save className="mr-2 h-4 w-4" />
                        Simpan Draft
                    </Button>
                    <Button onClick={handleSubmit} disabled={filledCount < totalCount}>
                        <Send className="mr-2 h-4 w-4" />
                        Kirim Final
                    </Button>
                </div>
            }
        >
            {/* Progress */}
            <div className="mb-6 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${(filledCount / totalCount) * 100}%` }}
                    />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                    {filledCount}/{totalCount}
                </span>
            </div>

            {/* Matrix per pilar */}
            {pilars.map((pilar) => {
                const pilarIndikators = indikators.filter((i) => i.pilar === pilar);
                return (
                    <Card key={pilar} className="mb-6">
                        <CardHeader>
                            <CardTitle className="text-lg">{pilar}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="py-3 pr-4 text-left font-medium text-muted-foreground w-8">No</th>
                                            <th className="py-3 pr-4 text-left font-medium text-muted-foreground">Indikator</th>
                                            {kualifikasi.map((k) => (
                                                <th key={k} className="py-3 text-center font-medium text-muted-foreground w-24">{k}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pilarIndikators.map((ind) => (
                                            <tr key={ind.id} className="border-b last:border-0">
                                                <td className="py-4 pr-4 text-muted-foreground">{ind.nomor}</td>
                                                <td className="py-4 pr-4">{ind.deskripsi}</td>
                                                {kualifikasi.map((k) => (
                                                    <td key={k} className="py-4 text-center">
                                                        <label className="inline-flex cursor-pointer">
                                                            <input
                                                                type="radio"
                                                                name={`ind-${ind.id}`}
                                                                checked={ind.nilai === k}
                                                                onChange={() => updateNilai(ind.id, k)}
                                                                className="h-4 w-4 accent-primary cursor-pointer"
                                                            />
                                                        </label>
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </AppShell>
    );
}
