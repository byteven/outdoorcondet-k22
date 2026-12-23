<?php

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

function fakeMediaJpeg(string $name = 'foto.jpg'): UploadedFile
{
    return UploadedFile::fake()->createWithContent(
        $name,
        base64_decode('/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q=='),
    );
}

beforeEach(function () {
    config(['filesystems.media.token' => 'secret-token']);
});

test('media endpoints reject missing or wrong token', function () {
    Storage::fake('public');
    Storage::fake('local');

    $this->postJson('/_media/upload')->assertUnauthorized();
    $this->withToken('salah')->postJson('/_media/upload')->assertUnauthorized();
    $this->get('/files/rental-payments/proof.jpg')->assertUnauthorized();
});

test('media server stores and deletes public images with a valid token', function () {
    Storage::fake('public');

    $upload = $this->withToken('secret-token')->post('/_media/upload', [
        'file' => fakeMediaJpeg(),
        'folder' => 'products',
    ]);

    $upload->assertCreated();
    $path = $upload->json('path');

    expect($path)->toStartWith('products/');
    Storage::disk('public')->assertExists($path);

    $this->withToken('secret-token')
        ->postJson('/_media/delete', ['path' => $path])
        ->assertOk();

    Storage::disk('public')->assertMissing($path);
});

test('media server rejects invalid folder and path traversal', function () {
    Storage::fake('public');

    $this->withToken('secret-token')
        ->withHeader('Accept', 'application/json')
        ->post('/_media/upload', [
            'file' => fakeMediaJpeg(),
            'folder' => '../etc',
        ])->assertUnprocessable();

    $this->withToken('secret-token')
        ->postJson('/_media/delete', ['path' => '../.env'])
        ->assertUnprocessable();
});

test('private media server stores, checks, and streams files with a valid token', function () {
    Storage::fake('local');

    $upload = $this->withToken('secret-token')->post('/files', [
        'file' => UploadedFile::fake()->createWithContent('proof.pdf', "%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"),
        'folder' => 'rental-payments',
    ]);

    $upload->assertCreated();
    $path = $upload->json('path');

    Storage::disk('local')->assertExists($path);

    $this->withToken('secret-token')
        ->head('/files/'.$path)
        ->assertOk();

    $this->withToken('secret-token')
        ->get('/files/'.$path)
        ->assertOk()
        ->assertHeader('Content-Type', 'application/pdf');

    $this->withToken('secret-token')
        ->get('/files/rental-payments/tidak-ada.pdf')
        ->assertNotFound();
});
