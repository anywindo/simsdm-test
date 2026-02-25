import { UserRole } from '@/types/roles';
import {
    LayoutDashboard,
    Users,
    Clock,
    BookOpen,
    Award,
    GraduationCap,
    Settings,
    FileText,
    type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
    label: string;
    icon: LucideIcon;
    href: string;
    roles: UserRole[] | '*';
    children?: NavigationItem[];
}

export const navigationItems: NavigationItem[] = [
    {
        label: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
        roles: '*',
    },
    {
        label: 'Data Pegawai',
        icon: Users,
        href: '/data-pegawai',
        roles: [UserRole.ADMIN, UserRole.OPERATOR],
    },
    {
        label: 'Presensi',
        icon: Clock,
        href: '/presensi',
        roles: [
            UserRole.ADMIN,
            UserRole.OPERATOR,
            UserRole.GURU,
            UserRole.TENDIK,
            UserRole.WAKA_KURIKULUM,
            UserRole.KEPALA_SEKOLAH,
        ],
        children: [
            {
                label: 'Kiosk Presensi',
                icon: Clock,
                href: '/presensi/kiosk',
                roles: [UserRole.GURU, UserRole.TENDIK, UserRole.ADMIN],
            },
            {
                label: 'Pengajuan Izin/Cuti',
                icon: FileText,
                href: '/presensi/pengajuan',
                roles: [UserRole.GURU, UserRole.TENDIK, UserRole.WAKA_KURIKULUM, UserRole.ADMIN],
            },
        ],
    },
    {
        label: 'Jurnal Kerja',
        icon: BookOpen,
        href: '/jurnal',
        roles: [
            UserRole.ADMIN,
            UserRole.OPERATOR,
            UserRole.GURU,
            UserRole.TENDIK,
            UserRole.WAKA_KURIKULUM,
            UserRole.WALI_KELAS,
        ],
        children: [
            {
                label: 'Isi Jurnal',
                icon: BookOpen,
                href: '/jurnal/entry',
                roles: [UserRole.GURU, UserRole.TENDIK, UserRole.WAKA_KURIKULUM, UserRole.WALI_KELAS, UserRole.ADMIN],
            },
            {
                label: 'Validasi Jurnal',
                icon: FileText,
                href: '/jurnal/validasi',
                roles: [UserRole.WAKA_KURIKULUM, UserRole.OPERATOR, UserRole.ADMIN],
            },
        ],
    },
    {
        label: 'Penilaian Kinerja',
        icon: Award,
        href: '/penilaian',
        roles: [
            UserRole.ADMIN,
            UserRole.GURU,
            UserRole.WAKA_KURIKULUM,
            UserRole.KEPALA_SEKOLAH,
            UserRole.WALI_KELAS,
        ],
        children: [
            {
                label: 'Evaluasi Diri',
                icon: FileText,
                href: '/penilaian/evaluasi-diri',
                roles: [UserRole.GURU, UserRole.WAKA_KURIKULUM, UserRole.WALI_KELAS, UserRole.TENDIK, UserRole.ADMIN],
            },
            {
                label: 'Peer Review',
                icon: Users,
                href: '/penilaian/peer-review',
                roles: [UserRole.GURU, UserRole.WAKA_KURIKULUM, UserRole.WALI_KELAS, UserRole.ADMIN],
            },
            {
                label: 'Bukti Kinerja',
                icon: FileText,
                href: '/penilaian/bukti-kinerja',
                roles: [UserRole.GURU, UserRole.WAKA_KURIKULUM, UserRole.WALI_KELAS, UserRole.ADMIN],
            },
        ],
    },
    {
        label: 'Pengembangan Diri',
        icon: GraduationCap,
        href: '/pengembangan',
        roles: [
            UserRole.GURU,
            UserRole.TENDIK,
            UserRole.WAKA_KURIKULUM,
            UserRole.WALI_KELAS,
        ],
    },
    {
        label: 'Pengaturan',
        icon: Settings,
        href: '/settings',
        roles: [UserRole.ADMIN],
    },
];
