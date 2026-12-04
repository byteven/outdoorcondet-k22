import { usePage } from '@inertiajs/react';
import { useCallback } from 'react';
import { resolveStorageUrl } from '@/lib/utils';

export function useStorageUrl() {
    const { storageUrl = '/storage' } = usePage().props as {
        storageUrl?: string;
    };

    return useCallback(
        (path: string | null | undefined) =>
            resolveStorageUrl(path, storageUrl),
        [storageUrl],
    );
}
