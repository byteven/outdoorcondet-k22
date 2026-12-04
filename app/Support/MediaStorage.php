<?php

namespace App\Support;

use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

final class MediaStorage
{
    /**
     * Resolve the disk name used for public media assets (products, packages).
     */
    public static function publicDiskName(): string
    {
        $disk = config('filesystems.public_disk', 'public');

        return is_string($disk) && $disk !== '' ? $disk : 'public';
    }

    /**
     * Resolve the disk name used for private media assets (payment proofs).
     */
    public static function privateDiskName(): string
    {
        $disk = config('filesystems.private_disk', 'local');

        return is_string($disk) && $disk !== '' ? $disk : 'local';
    }

    public static function publicDisk(): FilesystemAdapter
    {
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk(self::publicDiskName());

        return $disk;
    }

    public static function privateDisk(): FilesystemAdapter
    {
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk(self::privateDiskName());

        return $disk;
    }

    /**
     * Ensure a file store operation returned a valid relative path.
     */
    public static function ensureStoredPath(string|false $path): string
    {
        if ($path === false || $path === '') {
            throw new RuntimeException('Gagal menyimpan berkas ke storage. Periksa konfigurasi disk dan kredensial storage.');
        }

        return $path;
    }

    /**
     * Resolve the base public URL prefix for stored media paths.
     */
    public static function publicBaseUrl(): string
    {
        $diskName = self::publicDiskName();

        if ($diskName === 'public') {
            return '/storage';
        }

        $configuredUrl = config("filesystems.disks.{$diskName}.url");
        if (is_string($configuredUrl) && $configuredUrl !== '') {
            return rtrim($configuredUrl, '/');
        }

        $endpoint = config("filesystems.disks.{$diskName}.endpoint");
        $bucket = config("filesystems.disks.{$diskName}.bucket");

        if (is_string($endpoint) && is_string($bucket) && $bucket !== '') {
            $supabaseUrl = self::deriveSupabasePublicUrl($endpoint, $bucket);
            if ($supabaseUrl !== null) {
                return $supabaseUrl;
            }
        }

        $url = self::publicDisk()->url('');

        return rtrim($url, '/');
    }

    /**
     * Build a browser-accessible URL for a stored public media path.
     */
    public static function publicUrl(?string $path): ?string
    {
        if ($path === null || $path === '') {
            return null;
        }

        if (
            str_starts_with($path, 'http://')
            || str_starts_with($path, 'https://')
            || str_starts_with($path, '/')
        ) {
            return $path;
        }

        return self::publicBaseUrl().'/'.ltrim($path, '/');
    }

    /**
     * Determine whether a stored file path points to a browser-renderable image.
     */
    public static function isImagePath(string $path): bool
    {
        $extension = strtolower(pathinfo($path, PATHINFO_EXTENSION));

        return in_array($extension, ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'bmp'], true);
    }

    /**
     * Derive the public object URL base from a Supabase S3-compatible endpoint.
     */
    private static function deriveSupabasePublicUrl(string $endpoint, string $bucket): ?string
    {
        $parsed = parse_url($endpoint);
        if (! is_array($parsed) || ! isset($parsed['scheme'], $parsed['host'])) {
            return null;
        }

        $host = $parsed['host'];
        $path = $parsed['path'] ?? '';

        if (! str_contains($host, 'supabase.co') || ! str_contains($path, '/storage/v1/s3')) {
            return null;
        }

        // Handle both <ref>.supabase.co and <ref>.storage.supabase.co S3 hosts.
        $publicHost = preg_replace('/\.storage\.supabase\.co$/', '.supabase.co', $host) ?? $host;

        return sprintf(
            '%s://%s/storage/v1/object/public/%s',
            $parsed['scheme'],
            $publicHost,
            ltrim($bucket, '/'),
        );
    }
}
