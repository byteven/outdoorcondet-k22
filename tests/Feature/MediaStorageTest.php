<?php

use App\Support\MediaStorage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

function fakeJpeg(string $name = 'foto.jpg'): UploadedFile
{
    return UploadedFile::fake()->createWithContent(
        $name,
        base64_decode('/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q=='),
    );
}

beforeEach(function () {
    config([
        'filesystems.media.base_url' => null,
        'filesystems.media.private_base_url' => null,
        'filesystems.media.token' => null,
    ]);
});

test('local public disk uses the /storage prefix', function () {
    config([
        'filesystems.public_disk' => 'public',
        'filesystems.media.base_url' => null,
    ]);

    expect(MediaStorage::publicBaseUrl())->toBe('/storage')
        ->and(MediaStorage::publicUrl('products/a.webp'))->toBe('/storage/products/a.webp');
});

test('media base url origin is prefixed with /storage and trims trailing slash', function () {
    config(['filesystems.media.base_url' => 'https://media.example.trycloudflare.com/']);

    expect(MediaStorage::publicBaseUrl())->toBe('https://media.example.trycloudflare.com/storage')
        ->and(MediaStorage::publicUrl('products/a.webp'))->toBe('https://media.example.trycloudflare.com/storage/products/a.webp');
});

test('storePublic uploads to the media server when configured', function () {
    config([
        'filesystems.media.base_url' => 'https://media.example.test',
        'filesystems.media.token' => 'secret-token',
    ]);

    Http::fake([
        'https://media.example.test/_media/upload' => Http::response(['path' => 'products/uploaded.webp'], 201),
    ]);

    $path = MediaStorage::storePublic(fakeJpeg(), 'products');

    expect($path)->toBe('products/uploaded.webp');

    Http::assertSent(fn ($request) => $request->url() === 'https://media.example.test/_media/upload'
        && $request->hasHeader('Authorization', 'Bearer secret-token'));
});

test('deletePublic sends a delete request to the media server', function () {
    config(['filesystems.media.base_url' => 'https://media.example.test']);

    Http::fake([
        'https://media.example.test/_media/delete' => Http::response(['deleted' => true]),
    ]);

    MediaStorage::deletePublic('products/uploaded.webp');

    Http::assertSent(fn ($request) => $request->url() === 'https://media.example.test/_media/delete'
        && $request['path'] === 'products/uploaded.webp');
});

test('storePrivate and privateResponse use the private media server', function () {
    config([
        'filesystems.media.private_base_url' => 'https://private.example.test',
        'filesystems.media.token' => 'secret-token',
    ]);

    Http::fake(function ($request) {
        if ($request->method() === 'POST') {
            return Http::response(['path' => 'rental-payments/proof.jpg'], 201);
        }

        return Http::response('fake-image', 200, ['Content-Type' => 'image/jpeg']);
    });

    $path = MediaStorage::storePrivate(fakeJpeg('proof.jpg'), 'rental-payments');

    expect($path)->toBe('rental-payments/proof.jpg')
        ->and(MediaStorage::privateExists($path))->toBeTrue();

    $response = MediaStorage::privateResponse($path);

    expect($response->headers->get('Content-Type'))->toBe('image/jpeg');

    ob_start();
    $response->sendContent();
    $content = ob_get_clean();

    expect($content)->toBe('fake-image');
});

test('private media falls back to public media server when private server is unavailable', function () {
    config([
        'filesystems.media.base_url' => 'https://media.example.test',
        'filesystems.media.private_base_url' => 'https://private.example.test',
        'filesystems.media.token' => 'secret-token',
    ]);

    Http::fake(function ($request) {
        if ($request->method() === 'POST') {
            if (str_starts_with($request->url(), 'https://private.example.test/')) {
                return Http::response(['message' => 'Not Found'], 404);
            }

            return Http::response(['path' => 'rental-payments/proof.jpg'], 201);
        }

        if (str_starts_with($request->url(), 'https://private.example.test/')) {
            return Http::response('', 404);
        }

        return Http::response('fallback-image', 200, ['Content-Type' => 'image/jpeg']);
    });

    $path = MediaStorage::storePrivate(fakeJpeg('proof.jpg'), 'rental-payments');

    expect($path)->toBe('rental-payments/proof.jpg')
        ->and(MediaStorage::privateExists($path))->toBeTrue();

    $response = MediaStorage::privateResponse($path);

    ob_start();
    $response->sendContent();
    $content = ob_get_clean();

    expect($response->headers->get('Content-Type'))->toBe('image/jpeg')
        ->and($content)->toBe('fallback-image');
});

test('storePublic falls back to local disk when media base url is empty', function () {
    config(['filesystems.media.base_url' => null]);
    Storage::fake('public');

    $path = MediaStorage::storePublic(fakeJpeg(), 'products');

    Storage::disk('public')->assertExists($path);
});

test('s3 public disk uses the configured url and leaves absolute paths untouched', function () {
    config([
        'filesystems.public_disk' => 's3',
        'filesystems.disks.s3.url' => 'https://cdn.example.com/bucket/',
    ]);

    expect(MediaStorage::publicUrl('products/a.webp'))->toBe('https://cdn.example.com/bucket/products/a.webp')
        ->and(MediaStorage::publicUrl('https://other.example.com/a.webp'))->toBe('https://other.example.com/a.webp')
        ->and(MediaStorage::publicUrl(null))->toBeNull();
});

test('supabase s3 endpoint derives the public object url', function () {
    config([
        'filesystems.public_disk' => 's3',
        'filesystems.disks.s3.url' => null,
        'filesystems.disks.s3.endpoint' => 'https://abc.supabase.co/storage/v1/s3',
        'filesystems.disks.s3.bucket' => 'media',
    ]);

    expect(MediaStorage::publicBaseUrl())
        ->toBe('https://abc.supabase.co/storage/v1/object/public/media');
});

test('is image path accepts image extensions only', function () {
    expect(MediaStorage::isImagePath('products/a.webp'))->toBeTrue()
        ->and(MediaStorage::isImagePath('payments/proof.PDF'))->toBeFalse();
});
