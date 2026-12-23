<?php

namespace App\Support;

use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Http\Client\Response as HttpResponse;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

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
     * Origin server media publik (PRoot) tanpa akhiran slash, atau null bila lokal.
     */
    public static function mediaBaseUrl(): ?string
    {
        $url = config('filesystems.media.base_url');

        if (! is_string($url) || trim($url) === '') {
            return null;
        }

        return rtrim(trim($url), '/');
    }

    /**
     * Origin server media privat (PRoot) tanpa akhiran slash, atau null bila lokal.
     */
    public static function privateMediaBaseUrl(): ?string
    {
        $url = config('filesystems.media.private_base_url');

        if (! is_string($url) || trim($url) === '') {
            return null;
        }

        return rtrim(trim($url), '/');
    }

    public static function mediaToken(): string
    {
        $token = config('filesystems.media.token');

        return is_string($token) ? $token : '';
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
     * Simpan gambar publik ke server media (PRoot) atau disk lokal bila tidak dikonfigurasi.
     */
    public static function storePublic(UploadedFile $file, string $folder): string
    {
        $base = self::mediaBaseUrl();

        if ($base === null) {
            return self::ensureStoredPath($file->store($folder, self::publicDiskName()));
        }

        $response = self::mediaHttp()
            ->attach('file', self::fileContents($file), $file->getClientOriginalName())
            ->post($base.'/_media/upload', ['folder' => $folder]);

        return self::extractPath($response, 'Gagal mengunggah gambar ke server media.');
    }

    /**
     * Hapus gambar publik dari server media (PRoot) atau disk lokal.
     */
    public static function deletePublic(string $path): void
    {
        $base = self::mediaBaseUrl();

        if ($base === null) {
            self::publicDisk()->delete($path);

            return;
        }

        try {
            $response = self::mediaHttp()->post($base.'/_media/delete', ['path' => $path]);

            if (! $response->successful() && $response->status() !== 404) {
                report(new RuntimeException('Gagal menghapus gambar di server media (HTTP '.$response->status().').'));
            }
        } catch (\Throwable $e) {
            report($e);
        }
    }

    /**
     * Simpan bukti pembayaran privat ke server media (PRoot) atau disk lokal.
     */
    public static function storePrivate(UploadedFile $file, string $folder): string
    {
        $base = self::privateMediaBaseUrl();

        if ($base === null) {
            return self::ensureStoredPath($file->store($folder, self::privateDiskName()));
        }

        try {
            $response = self::mediaHttp()
                ->attach('file', self::fileContents($file), $file->getClientOriginalName())
                ->post($base.'/files', ['folder' => $folder]);

            return self::extractPath($response, 'Gagal mengunggah bukti pembayaran ke server media privat.');
        } catch (\Throwable $privateException) {
            // Server media privat sedang tidak tersedia/misconfigured: pakai server
            // media publik sebagai cadangan agar unggah bukti tetap berhasil.
            $publicBase = self::mediaBaseUrl();

            if ($publicBase === null) {
                throw $privateException;
            }

            $response = self::mediaHttp()
                ->attach('file', self::fileContents($file), $file->getClientOriginalName())
                ->post($publicBase.'/_media/upload', ['folder' => $folder]);

            return self::extractPath($response, 'Gagal mengunggah bukti pembayaran ke server media.');
        }
    }

    /**
     * Simpan konten privat pada path relatif tertentu (dipakai seeder).
     */
    public static function putPrivate(string $path, string $contents): void
    {
        $base = self::privateMediaBaseUrl();

        if ($base === null) {
            self::privateDisk()->put($path, $contents);

            return;
        }

        $response = self::mediaHttp()
            ->attach('file', $contents, basename($path))
            ->post($base.'/files', ['path' => $path]);

        self::extractPath($response, 'Gagal menyimpan berkas privat ke server media.');
    }

    public static function privateExists(string $path): bool
    {
        $base = self::privateMediaBaseUrl();

        if ($base === null) {
            return self::privateDisk()->exists($path);
        }

        if (self::remoteExists(self::privateFileUrl($base, $path))) {
            return true;
        }

        $publicBase = self::mediaBaseUrl();

        return $publicBase !== null
            && self::remoteExists(self::publicFileUrl($publicBase, $path));
    }

    private static function remoteExists(string $url): bool
    {
        try {
            return self::mediaHttp()->head($url)->successful();
        } catch (\Throwable) {
            return false;
        }
    }

    /**
     * Ambil bukti pembayaran privat dari server media (PRoot) dan stream ke browser.
     */
    public static function privateResponse(string $path): SymfonyResponse
    {
        $base = self::privateMediaBaseUrl();

        if ($base === null) {
            $disk = self::privateDisk();

            abort_unless($disk->exists($path), 404);

            return $disk->response($path);
        }

        $privateResponse = self::tryRemoteGet(self::privateFileUrl($base, $path));

        if ($privateResponse !== null && $privateResponse->successful()) {
            return self::streamRemoteResponse($privateResponse, $path);
        }

        $publicBase = self::mediaBaseUrl();
        $publicResponse = $publicBase !== null
            ? self::tryRemoteGet(self::publicFileUrl($publicBase, $path))
            : null;

        if ($publicResponse !== null && $publicResponse->successful()) {
            return self::streamRemoteResponse($publicResponse, $path);
        }

        if (
            ($privateResponse !== null && $privateResponse->status() === 404)
            || ($publicResponse !== null && $publicResponse->status() === 404)
        ) {
            abort(404);
        }

        abort(502, 'Gagal mengambil berkas dari server media privat.');
    }

    private static function tryRemoteGet(string $url): ?HttpResponse
    {
        try {
            return self::mediaHttp()
                ->withOptions(['stream' => true])
                ->get($url);
        } catch (\Throwable) {
            return null;
        }
    }

    private static function streamRemoteResponse(HttpResponse $response, string $path): SymfonyResponse
    {
        $body = $response->toPsrResponse()->getBody();

        $headers = ['Content-Type' => $response->header('Content-Type') ?: 'application/octet-stream'];
        foreach (['Content-Length', 'Content-Disposition'] as $name) {
            $value = $response->header($name);
            if (is_string($value) && $value !== '') {
                $headers[$name] = $value;
            }
        }

        if (! isset($headers['Content-Disposition'])) {
            $headers['Content-Disposition'] = 'inline; filename="'.basename($path).'"';
        }

        return response()->stream(function () use ($body): void {
            while (! $body->eof()) {
                echo $body->read(8192);
            }
        }, $response->status(), $headers);
    }

    /**
     * Resolve the base public URL prefix for stored media paths.
     */
    public static function publicBaseUrl(): string
    {
        $mediaBase = self::mediaBaseUrl();

        if ($mediaBase !== null) {
            return $mediaBase.'/storage';
        }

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

    private static function mediaHttp(): PendingRequest
    {
        return Http::withToken(self::mediaToken())
            ->acceptJson()
            ->timeout(30);
    }

    private static function fileContents(UploadedFile $file): string
    {
        $contents = file_get_contents($file->getRealPath());

        if ($contents === false) {
            throw new RuntimeException('Gagal membaca berkas unggahan.');
        }

        return $contents;
    }

    private static function extractPath(HttpResponse $response, string $message): string
    {
        if (! $response->successful()) {
            throw new RuntimeException($message.' HTTP '.$response->status().'.');
        }

        $path = $response->json('path');

        if (! is_string($path) || $path === '') {
            throw new RuntimeException($message.' Respons server media tidak berisi path.');
        }

        return $path;
    }

    private static function privateFileUrl(string $base, string $path): string
    {
        $encoded = implode('/', array_map('rawurlencode', explode('/', ltrim($path, '/'))));

        return $base.'/files/'.$encoded;
    }

    private static function publicFileUrl(string $base, string $path): string
    {
        $encoded = implode('/', array_map('rawurlencode', explode('/', ltrim($path, '/'))));

        return rtrim($base, '/').'/storage/'.$encoded;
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
