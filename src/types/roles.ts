export enum UserRole {
    ADMIN = 'admin',
    OPERATOR = 'operator',
    GURU = 'guru',
    WAKA_KURIKULUM = 'waka_kurikulum',
    KEPALA_SEKOLAH = 'kepala_sekolah',
    TENDIK = 'tendik',
    WALI_KELAS = 'wali_kelas',
    YAYASAN = 'yayasan',
}

export const ROLE_LABELS: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'Administrator',
    [UserRole.OPERATOR]: 'Operator Sekolah',
    [UserRole.GURU]: 'Guru',
    [UserRole.WAKA_KURIKULUM]: 'Waka Kurikulum',
    [UserRole.KEPALA_SEKOLAH]: 'Kepala Sekolah',
    [UserRole.TENDIK]: 'Tenaga Kependidikan',
    [UserRole.WALI_KELAS]: 'Wali Kelas',
    [UserRole.YAYASAN]: 'Yayasan',
};

export type Permission =
    | 'manage_users'
    | 'view_all_pegawai'
    | 'edit_pegawai'
    | 'delete_pegawai'
    | 'generate_id_card'
    | 'validate_jurnal_guru'
    | 'validate_jurnal_tendik'
    | 'approve_leave'
    | 'final_approval'
    | 'assign_peer_review'
    | 'view_reports'
    | 'view_analytics'
    | 'fill_jurnal_mengajar'
    | 'fill_jurnal_karyawan'
    | 'fill_jurnal_manajemen'
    | 'fill_evaluasi_diri'
    | 'upload_bukti_kinerja'
    | 'fill_peer_review'
    | 'presensi_kiosk';

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
    [UserRole.ADMIN]: [
        'manage_users',
        'view_all_pegawai',
        'edit_pegawai',
        'delete_pegawai',
        'generate_id_card',
        'validate_jurnal_tendik',
        'approve_leave',
        'view_reports',
        'view_analytics',
    ],
    [UserRole.OPERATOR]: [
        'view_all_pegawai',
        'edit_pegawai',
        'validate_jurnal_tendik',
        'view_reports',
    ],
    [UserRole.GURU]: [
        'fill_jurnal_mengajar',
        'fill_evaluasi_diri',
        'upload_bukti_kinerja',
        'fill_peer_review',
        'presensi_kiosk',
    ],
    [UserRole.WAKA_KURIKULUM]: [
        'validate_jurnal_guru',
        'assign_peer_review',
        'view_reports',
        'fill_jurnal_manajemen',
        'fill_evaluasi_diri',
        'upload_bukti_kinerja',
    ],
    [UserRole.KEPALA_SEKOLAH]: [
        'final_approval',
        'view_reports',
        'view_analytics',
        'fill_evaluasi_diri',
    ],
    [UserRole.TENDIK]: [
        'fill_jurnal_karyawan',
        'presensi_kiosk',
        'fill_evaluasi_diri',
    ],
    [UserRole.WALI_KELAS]: [
        'fill_jurnal_mengajar',
        'fill_jurnal_manajemen',
        'fill_evaluasi_diri',
        'upload_bukti_kinerja',
        'fill_peer_review',
    ],
    [UserRole.YAYASAN]: [
        'view_analytics',
        'view_reports',
    ],
};
