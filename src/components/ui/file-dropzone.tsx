import * as React from 'react';
import { useDropzone, type DropzoneOptions } from 'react-dropzone';
import { Upload, X, FileText, Image } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '@/config/constants';

interface FileDropzoneProps extends Omit<DropzoneOptions, 'onDrop'> {
    onFilesSelected: (files: File[]) => void;
    files?: File[];
    onRemoveFile?: (index: number) => void;
    className?: string;
    label?: string;
    acceptedTypes?: 'document' | 'image' | 'all';
}

export function FileDropzone({
    onFilesSelected,
    files = [],
    onRemoveFile,
    className,
    label = 'Seret file ke sini, atau klik untuk memilih',
    acceptedTypes = 'all',
    maxSize = MAX_FILE_SIZE,
    ...dropzoneOptions
}: FileDropzoneProps) {
    const acceptMap: Record<string, Record<string, string[]>> = {
        document: { 'application/pdf': ['.pdf'] },
        image: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] },
        all: {
            'application/pdf': ['.pdf'],
            'image/png': ['.png'],
            'image/jpeg': ['.jpg', '.jpeg'],
        },
    };

    const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
        onDrop: onFilesSelected,
        accept: acceptMap[acceptedTypes],
        maxSize,
        ...dropzoneOptions,
    });

    const getFileIcon = (file: File) => {
        if (file.type.startsWith('image/')) return <Image className="h-4 w-4 text-text-activity" />;
        return <FileText className="h-4 w-4 text-text-activity" />;
    };

    const formatSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    return (
        <div className={cn('space-y-3', className)}>
            <div
                {...getRootProps()}
                className={cn(
                    'flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center transition-colors duration-[var(--transition-fast)] cursor-pointer',
                    isDragActive
                        ? 'border-primary bg-primary/5'
                        : 'border-input hover:border-primary/50 hover:bg-muted/50',
                )}
            >
                <input {...getInputProps()} />
                <Upload className="mb-3 h-8 w-8 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                    Format: {ALLOWED_FILE_TYPES[acceptedTypes].join(', ')} — Maks. {formatSize(maxSize)}
                </p>
            </div>

            {fileRejections.length > 0 && (
                <p className="text-xs text-destructive">
                    {fileRejections[0].errors[0]?.message || 'File tidak valid'}
                </p>
            )}

            {files.length > 0 && (
                <ul className="space-y-2">
                    {files.map((file, i) => (
                        <li
                            key={`${file.name}-${i}`}
                            className="flex items-center justify-between rounded-md border bg-card px-3 py-2"
                        >
                            <div className="flex items-center gap-2 text-sm">
                                {getFileIcon(file)}
                                <span className="max-w-[200px] truncate">{file.name}</span>
                                <span className="text-xs text-muted-foreground">({formatSize(file.size)})</span>
                            </div>
                            {onRemoveFile && (
                                <button
                                    type="button"
                                    onClick={() => onRemoveFile(i)}
                                    className="rounded-sm p-1 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
