<?php

namespace App\Http\Controllers\Media;

use App\Http\Controllers\Controller;
use App\Support\MediaStorage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

/**
 * Endpoint server media di PRoot. Semua route dilindungi VerifyMediaToken.
 * - /_media/*  : gambar publik (products, packages) untuk disk public.
 * - /files/*   : bukti pembayaran privat pada disk local (tidak di-symlink).
 */
class MediaServerController extends Controller
{
    /**
     * @var array<int, string>
     */
    private const PUBLIC_FOLDERS = [
        'products',
        'packages',
        'rental-payments',
        'seed/products',
        'seed/packages',
    ];

    /**
     * @var array<int, string>
     */
    private const PRIVATE_FOLDERS = [
        'rental-payments',
        'seed/products',
    ];

    public function upload(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
            'folder' => ['required', 'string', Rule::in(self::PUBLIC_FOLDERS)],
        ]);

        $path = $request->file('file')->store($validated['folder'], 'public');

        return response()->json([
            'path' => MediaStorage::ensureStoredPath($path),
        ], 201);
    }

    public function delete(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'path' => ['required', 'string'],
        ]);

        abort_unless($this->isSafePath($validated['path']), 422, 'Path tidak valid.');

        Storage::disk('public')->delete($validated['path']);

        return response()->json(['deleted' => true]);
    }

    public function uploadPrivate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'file' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:10240'],
            'folder' => ['nullable', 'string', Rule::in(self::PRIVATE_FOLDERS)],
            'path' => ['nullable', 'string'],
        ]);

        $request->validate([
            'folder' => ['required_without:path'],
            'path' => ['required_without:folder'],
        ]);

        if (! empty($validated['path'])) {
            $path = (string) $validated['path'];
            abort_unless($this->isSafePath($path), 422, 'Path tidak valid.');

            Storage::disk('local')->put($path, $request->file('file')->get());

            return response()->json(['path' => $path], 201);
        }

        $storedPath = $request->file('file')->store((string) $validated['folder'], 'local');

        return response()->json([
            'path' => MediaStorage::ensureStoredPath($storedPath),
        ], 201);
    }

    public function showPrivate(string $path): SymfonyResponse
    {
        abort_unless($this->isSafePath($path), 404);

        $disk = Storage::disk('local');

        abort_unless($disk->exists($path), 404);

        return $disk->response($path);
    }

    private function isSafePath(string $path): bool
    {
        if ($path === '' || str_starts_with($path, '/') || str_contains($path, '\\')) {
            return false;
        }

        foreach (explode('/', $path) as $segment) {
            if ($segment === '' || $segment === '.' || $segment === '..') {
                return false;
            }
        }

        return true;
    }
}
