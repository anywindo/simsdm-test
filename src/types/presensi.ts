export type StatusPresensi = 'Hadir' | 'Izin' | 'Sakit' | 'Cuti' | 'Alpha' | 'Terlambat';
export type StatusPengajuan = 'Pending' | 'Disetujui' | 'Ditolak';

export interface Presensi {
    id: number;
    pegawai_id: number;
    tanggal: string;
    jam_masuk: string | null;
    jam_keluar: string | null;
    status: StatusPresensi;
    sumber: 'Kiosk' | 'Jurnal' | 'Manual';
    created_at: string;
}

export interface PengajuanIzin {
    id: number;
    pegawai_id: number;
    jenis: 'Izin' | 'Sakit' | 'Cuti';
    tanggal_mulai: string;
    tanggal_selesai: string;
    alasan: string;
    lampiran_url: string | null;
    status: StatusPengajuan;
    disetujui_oleh: number | null;
    catatan_persetujuan: string | null;
    created_at: string;
    updated_at: string;
}
