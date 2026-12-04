<?php

use App\Support\MediaStorage;

test('local public disk uses the /storage prefix', function () {
    config(['filesystems.public_disk' => 'public']);

    expect(MediaStorage::publicBaseUrl())->toBe('/storage')
        ->and(MediaStorage::publicUrl('products/a.webp'))->toBe('/storage/products/a.webp');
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
