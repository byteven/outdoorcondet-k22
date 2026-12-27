<?php

use App\Models\User;
use App\UserRole;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('admin.dashboard'));
    $response->assertRedirect(route('login'));
});

test('admins can visit the dashboard', function () {
    $this->actingAs(User::factory()->create(['role' => UserRole::Admin]));

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();
});

test('admins visiting the admin base url are redirected to the dashboard', function () {
    $this->actingAs(User::factory()->create(['role' => UserRole::Admin]));

    $this->get('/admin')->assertRedirect(route('admin.dashboard', absolute: false));
    $this->get('/admin/')->assertRedirect(route('admin.dashboard', absolute: false));
});

test('guests visiting the admin base url are redirected to the login page', function () {
    $response = $this->get('/admin');

    $response->assertRedirect(route('login'));
});

test('customers visiting the admin base url are redirected away', function () {
    $this->actingAs(User::factory()->create(['role' => UserRole::Customer]));

    $response = $this->get('/admin');

    $response->assertRedirect(route('home'));
});

test('customers are redirected away from the dashboard', function () {
    $this->actingAs(User::factory()->create(['role' => UserRole::Customer]));

    $response = $this->get(route('admin.dashboard'));
    $response->assertRedirect(route('home'));
});
