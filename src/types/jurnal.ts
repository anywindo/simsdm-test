export type StatusJurnal = 'Draft' | 'Menunggu_Validasi' | 'Disetujui' | 'Ditolak';
export type JenisJurnal = 'Mengajar' | 'Karyawan' | 'Manajemen' | 'Wali_Kelas';

export interface JurnalMengajar {
    id: number;
    pegawai_id: number;
    tanggal: string;
    mata_pelajaran: string;
    kelas: string;
    jam_ke: string;
    materi: string;
    kendala: string;
    solusi: string;
    foto_kbm_url: string | null;
    status: StatusJurnal;
    catatan_validator: string | null;
    validated_by: number | null;
    validated_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface ProgramKerjaItem {
    id: number;
    jabatan: string;
    deskripsi: string;
    is_completed: boolean;
}

export interface JurnalKaryawan {
    id: number;
    pegawai_id: number;
    tanggal: string;
    checklist_items: ProgramKerjaItem[];
    foto_url: string | null;
    status: StatusJurnal;
    catatan_validator: string | null;
    validated_by: number | null;
    validated_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface JurnalManajemen {
    id: number;
    pegawai_id: number;
    tanggal: string;
    deskripsi_kegiatan: string;
    hasil: string;
    kendala: string;
    tindak_lanjut: string;
    foto_url: string | null;
    status: StatusJurnal;
    catatan_validator: string | null;
    validated_by: number | null;
    validated_at: string | null;
    created_at: string;
    updated_at: string;
}
