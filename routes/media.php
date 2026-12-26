<?php

use App\Http\Controllers\Media\MediaServerController;
use App\Http\Middleware\VerifyMediaToken;
use Illuminate\Support\Facades\Route;

Route::prefix('_media')->middleware(VerifyMediaToken::class)->group(function () {
    Route::post('upload', [MediaServerController::class, 'upload']);
    Route::post('delete', [MediaServerController::class, 'delete']);
});

Route::prefix('files')->middleware(VerifyMediaToken::class)->group(function () {
    Route::post('/', [MediaServerController::class, 'uploadPrivate']);
    Route::get('{path}', [MediaServerController::class, 'showPrivate'])->where('path', '.*');
});
