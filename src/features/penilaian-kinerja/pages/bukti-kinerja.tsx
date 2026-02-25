import * as React from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { FileDropzone } from '@/components/ui/file-dropzone';
import { CheckCircle2, XCircle } from 'lucide-react';

interface IndikatorBukti {
    id: number;
    pilar: string;
    nomor: number;
    deskripsi: string;
    ekspektasi: string;
    hasEvidence: boolean;
}

const mockBukti: IndikatorBukti[] = [
    { id: 1, pilar: 'Pedagogik', nomor: 1, deskripsi: 'Karakteristik peserta didik', ekspektasi: 'Foto/dokumen analisis karakteristik siswa', hasEvidence: true },
    { id: 2, pilar: 'Pedagogik', nomor: 2, deskripsi: 'Teori belajar', ekspektasi: 'RPP yang menunjukkan penerapan teori belajar', hasEvidence: false },
    { id: 3, pilar: 'Pedagogik', nomor: 3, deskripsi: 'Pengembangan kurikulum', ekspektasi: 'Silabus atau dokumen kurikulum yang dikembangkan', hasEvidence: true },
    { id: 4, pilar: 'Profesional', nomor: 1, deskripsi: 'Penguasaan materi', ekspektasi: 'Sertifikat pelatihan atau karya ilmiah', hasEvidence: false },
    { id: 5, pilar: 'Profesional', nomor: 2, deskripsi: 'Pengembangan profesi', ekspektasi: 'Bukti keikutsertaan seminar/workshop', hasEvidence: false },
    { id: 6, pilar: 'Sosial', nomor: 1, deskripsi: 'Sikap inklusif', ekspektasi: 'Dokumentasi kegiatan bersama rekan kerja', hasEvidence: true },
    { id: 7, pilar: 'Kepribadian', nomor: 1, deskripsi: 'Norma dan etika', ekspektasi: 'Surat keterangan berkelakuan baik', hasEvidence: false },
];

const pilars = ['Pedagogik', 'Profesional', 'Sosial', 'Kepribadian'];

export default function BuktiKinerjaPage() {
    return (
        <AppShell title="Bukti Kinerja PKG" description="Unggah bukti kinerja per indikator kompetensi.">
            <Card>
                <CardContent className="p-0">
                    <Tabs defaultValue="Pedagogik">
                        <TabsList className="w-full justify-start rounded-none border-b bg-transparent px-6 pt-4">
                            {pilars.map((pilar) => {
                                const items = mockBukti.filter((b) => b.pilar === pilar);
                                const completed = items.filter((b) => b.hasEvidence).length;
                                return (
                                    <TabsTrigger key={pilar} value={pilar} className="relative">
                                        {pilar}
                                        <Badge
                                            variant={completed === items.length ? 'success' : 'muted'}
                                            className="ml-2 text-[10px]"
                                        >
                                            {completed}/{items.length}
                                        </Badge>
                                    </TabsTrigger>
                                );
                            })}
                        </TabsList>

                        {pilars.map((pilar) => {
                            const items = mockBukti.filter((b) => b.pilar === pilar);
                            return (
                                <TabsContent key={pilar} value={pilar} className="px-6 pb-6">
                                    <Accordion type="single" collapsible className="w-full">
                                        {items.map((item) => (
                                            <AccordionItem key={item.id} value={`item-${item.id}`}>
                                                <AccordionTrigger>
                                                    <div className="flex items-center gap-3 text-left">
                                                        {item.hasEvidence ? (
                                                            <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                                                        ) : (
                                                            <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                                                        )}
                                                        <span>
                                                            {item.nomor}. {item.deskripsi}
                                                        </span>
                                                    </div>
                                                </AccordionTrigger>
                                                <AccordionContent>
                                                    <div className="space-y-4 pl-8">
                                                        <div className="rounded-md bg-muted/50 p-3">
                                                            <p className="text-sm font-medium text-muted-foreground">
                                                                Ekspektasi Bukti:
                                                            </p>
                                                            <p className="text-sm">{item.ekspektasi}</p>
                                                        </div>
                                                        <FileDropzone
                                                            onFilesSelected={(files) => console.log('Files:', files)}
                                                            acceptedTypes="all"
                                                            label="Unggah file bukti kinerja"
                                                        />
                                                    </div>
                                                </AccordionContent>
                                            </AccordionItem>
                                        ))}
                                    </Accordion>
                                </TabsContent>
                            );
                        })}
                    </Tabs>
                </CardContent>
            </Card>
        </AppShell>
    );
}
