export type StatusKepegawaian = 'GTY' | 'Kontrak' | 'Tendik_Tetap' | 'Tendik_Kontrak';

export type JabatanStruktural =
    | 'Kepala Sekolah'
    | 'Waka Kurikulum'
    | 'Waka Kesiswaan'
    | 'Waka Sarana'
    | 'Waka Humas'
    | 'Kepala TU'
    | 'Guru'
    | 'Staff TU'
    | 'Staff Perpustakaan'
    | 'Staff Laboratorium'
    | 'Satpam'
    | 'Kebersihan';

export interface Pegawai {
    id: number;
    niy: string;
    nama: string;
    email: string;
    no_telepon: string;
    tempat_lahir: string;
    tanggal_lahir: string;
    jenis_kelamin: 'L' | 'P';
    alamat: string;
    foto_url: string | null;
    status_kepegawaian: StatusKepegawaian;
    jabatan_struktural: JabatanStruktural;
    tanggal_masuk: string;
    tanggal_keluar: string | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface DokumenPegawai {
    id: number;
    pegawai_id: number;
    jenis: 'KTP' | 'KK' | 'Akta_Lahir' | 'Ijazah' | 'Sertifikat' | 'Lainnya';
    nama_file: string;
    file_url: string;
    uploaded_at: string;
}
