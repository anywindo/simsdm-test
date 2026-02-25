export type KualifikasiPenilaian = 'Baik' | 'Cukup' | 'Kurang';
export type StatusEvaluasi = 'Draft' | 'Submitted' | 'Divalidasi';

export interface IndikatorEvaluasi {
    id: number;
    pilar: 'Pedagogik' | 'Profesional' | 'Sosial' | 'Kepribadian';
    nomor: number;
    deskripsi: string;
    nilai: KualifikasiPenilaian | null;
}

export interface EvaluasiDiri {
    id: number;
    pegawai_id: number;
    semester: string;
    tahun_ajaran: string;
    indikator: IndikatorEvaluasi[];
    status: StatusEvaluasi;
    submitted_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface BuktiKinerja {
    id: number;
    pegawai_id: number;
    indikator_id: number;
    pilar: 'Pedagogik' | 'Profesional' | 'Sosial' | 'Kepribadian';
    nama_file: string;
    file_url: string;
    uploaded_at: string;
}

export interface PeerReview {
    id: number;
    penilai_id: number;
    dinilai_id: number;
    semester: string;
    tahun_ajaran: string;
    indikator: IndikatorEvaluasi[];
    status: StatusEvaluasi;
    submitted_at: string | null;
    created_at: string;
}

export interface PeerReviewAssignment {
    id: number;
    penilai_id: number;
    dinilai_id: number;
    penilai_nama: string;
    dinilai_nama: string;
    semester: string;
    tahun_ajaran: string;
    status: StatusEvaluasi;
}
