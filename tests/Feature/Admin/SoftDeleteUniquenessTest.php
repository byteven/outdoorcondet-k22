<?php

use App\Models\Attribute;
use App\Models\Category;
use App\Models\Customer;
use App\Models\Package;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use App\UserRole;
use Illuminate\Database\QueryException;
use Illuminate\Support\Facades\Storage;

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => UserRole::Admin]);
    Storage::fake('public');
});

test('deleted category slug can be reused while active category slug stays unique', function () {
    $deleted = Category::create(['name' => 'Tenda Lama', 'slug' => 'tenda']);
    $deleted->delete();

    $this->actingAs($this->admin)
        ->post(route('admin.categories.store'), [
            'name' => 'Tenda Baru',
            'slug' => 'tenda',
            'description' => 'Kategori baru',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Category::where('slug', 'tenda')->first()?->name)->toBe('Tenda Baru');

    $this->actingAs($this->admin)
        ->post(route('admin.categories.store'), [
            'name' => 'Tenda Duplikat',
            'slug' => 'tenda',
            'description' => 'Kategori duplikat',
        ])
        ->assertSessionHasErrors('slug');

    expect(fn () => Category::create(['name' => 'Tenda DB', 'slug' => 'tenda']))
        ->toThrow(QueryException::class);
});

test('deleted attribute name can be reused while active attribute name stays unique', function () {
    $deleted = Attribute::create(['name' => 'Warna']);
    $deleted->delete();

    $this->actingAs($this->admin)
        ->post(route('admin.attributes.store'), [
            'name' => 'Warna',
            'description' => 'Atribut baru',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Attribute::where('name', 'Warna')->count())->toBe(1);

    $this->actingAs($this->admin)
        ->post(route('admin.attributes.store'), [
            'name' => 'Warna',
            'description' => 'Atribut duplikat',
        ])
        ->assertSessionHasErrors('name');

    expect(fn () => Attribute::create(['name' => 'Warna']))
        ->toThrow(QueryException::class);
});

test('deleted product slug can be reused while active product slug stays unique', function () {
    $deleted = Product::factory()->create(['slug' => 'produk-lama']);
    $deleted->delete();

    $category = Category::factory()->create();
    $attribute = Attribute::factory()->create(['name' => 'Warna Produk']);

    $this->actingAs($this->admin)
        ->post(route('admin.products.store'), [
            'category_id' => $category->id,
            'name' => 'Produk Baru',
            'slug' => 'produk-lama',
            'description' => 'Produk baru',
            'is_active' => true,
            'primary_image' => 0,
            'variants' => [
                [
                    'sku' => 'PRD-BARU-001',
                    'stock' => 5,
                    'rental_price_per_day' => 50000,
                    'weight_grams' => 1000,
                    'is_active' => true,
                    'values' => [
                        ['attribute_id' => $attribute->id, 'value' => 'Merah'],
                    ],
                ],
            ],
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Product::where('slug', 'produk-lama')->first()?->name)->toBe('Produk Baru');

    $this->actingAs($this->admin)
        ->post(route('admin.products.store'), [
            'category_id' => $category->id,
            'name' => 'Produk Duplikat',
            'slug' => 'produk-lama',
            'is_active' => true,
        ])
        ->assertSessionHasErrors('slug');

    expect(fn () => Product::factory()->create(['slug' => 'produk-lama']))
        ->toThrow(QueryException::class);
});

test('deleted package slug can be reused while active package slug stays unique', function () {
    $deleted = Package::factory()->create(['slug' => 'paket-lama']);
    $deleted->delete();

    $variant = ProductVariant::factory()->create(['stock' => 5]);

    $this->actingAs($this->admin)
        ->post(route('admin.packages.store'), [
            'name' => 'Paket Baru',
            'slug' => 'paket-lama',
            'description' => 'Paket baru',
            'daily_price' => 55000,
            'deposit_per_package' => 100000,
            'is_active' => true,
            'items' => [
                [
                    'product_id' => $variant->product_id,
                    'allow_variant_selection' => false,
                    'product_variant_id' => $variant->id,
                    'quantity' => 1,
                ],
            ],
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Package::where('slug', 'paket-lama')->first()?->name)->toBe('Paket Baru');

    $this->actingAs($this->admin)
        ->post(route('admin.packages.store'), [
            'name' => 'Paket Duplikat',
            'slug' => 'paket-lama',
            'daily_price' => 55000,
            'items' => [],
        ])
        ->assertSessionHasErrors('slug');

    expect(fn () => Package::factory()->create(['slug' => 'paket-lama']))
        ->toThrow(QueryException::class);
});

test('deleted customer email can be reused through customer creation', function () {
    $customer = Customer::factory()->create();
    $email = $customer->user->email;
    $userId = $customer->user_id;
    $customer->delete();

    $this->actingAs($this->admin)
        ->post(route('admin.customers.store'), [
            'name' => 'Pelanggan Kembali',
            'email' => $email,
            'password' => 'Baru12345',
            'phone_number' => '0812999888777',
            'emergency_contact' => '6281234567890 (Orang Tua)',
            'social_media' => 'https://instagram.com/pelangganbaru',
            'address' => 'Jl. Condet Raya No. 1',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $restored = Customer::where('user_id', $userId)->firstOrFail();

    expect($restored->id)->toBe($customer->id)
        ->and($restored->trashed())->toBeFalse()
        ->and($restored->is_active)->toBeTrue()
        ->and($restored->user->email)->toBe($email);
});
