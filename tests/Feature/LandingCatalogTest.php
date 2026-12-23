<?php

use App\Models\Category;
use App\Models\Package;
use App\Models\Product;
use App\Models\ProductVariant;
use Inertia\Testing\AssertableInertia;

test('landing page exposes only the active catalog tab', function () {
    $category = Category::factory()->create([
        'name' => 'Tenda & Shelter',
        'slug' => 'tenda-shelter',
    ]);

    $product = Product::factory()->create([
        'category_id' => $category->id,
        'name' => 'Tenda Dome 4P',
        'slug' => 'tenda-dome-4p',
        'description' => 'Tenda dome untuk empat orang.',
    ]);

    $variant = ProductVariant::factory()->create([
        'product_id' => $product->id,
        'sku' => 'OC-TND-4P',
        'stock' => 6,
        'rental_price_per_day' => 20000,
        'deposit_per_unit' => 50000,
        'is_active' => true,
    ]);

    $package = Package::create([
        'name' => 'Paket Camping Dasar',
        'slug' => 'paket-camping-dasar',
        'description' => 'Paket camping lengkap.',
        'daily_price' => 55000,
        'deposit_per_package' => 150000,
        'is_active' => true,
    ]);

    $package->items()->create([
        'product_id' => $variant->product_id,
        'product_variant_id' => $variant->id,
        'quantity' => 2,
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('landing')
            ->has('catalog.categories', 1)
            ->where('catalog.categories.0.name', 'Tenda & Shelter')
            ->has('catalog.products', 1)
            ->where('catalog.products.0.name', 'Tenda Dome 4P')
            ->where('catalog.products.0.stock', 6)
            ->where('catalog.products.0.available', null)
            ->where('catalog.packages', null));

    $this->get(route('home', ['tab' => 'bundle']))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('landing')
            ->where('catalog.categories', [])
            ->where('catalog.products', null)
            ->has('catalog.packages', 1)
            ->where('catalog.packages.0.name', 'Paket Camping Dasar')
            ->where('catalog.packages.0.available', null)
            ->has('catalog.packages.0.items', 1)
            ->where('catalog.packages.0.items.0.name', 'Tenda Dome 4P')
            ->where('catalog.packages.0.items.0.quantity', 2));
});

test('landing catalog batches availability for products and packages', function () {
    $firstProduct = Product::factory()->create([
        'name' => 'Alpha Tenda',
        'slug' => 'alpha-tenda',
        'is_active' => true,
    ]);
    $firstVariant = ProductVariant::factory()->create([
        'product_id' => $firstProduct->id,
        'stock' => 6,
        'is_active' => true,
    ]);

    $secondProduct = Product::factory()->create([
        'name' => 'Beta Tenda',
        'slug' => 'beta-tenda',
        'is_active' => true,
    ]);
    ProductVariant::factory()->create([
        'product_id' => $secondProduct->id,
        'stock' => 4,
        'is_active' => true,
    ]);

    $package = Package::create([
        'name' => 'Paket Alpha',
        'slug' => 'paket-alpha',
        'daily_price' => 55000,
        'deposit_per_package' => 150000,
        'is_active' => true,
    ]);

    $package->items()->create([
        'product_id' => $firstProduct->id,
        'product_variant_id' => $firstVariant->id,
        'quantity' => 2,
    ]);

    $range = [
        'pickup_date' => '2026-11-01',
        'return_date' => '2026-11-02',
    ];

    $this->get(route('home', $range))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('landing')
            ->has('catalog.products', 2)
            ->where('catalog.products.0.name', 'Alpha Tenda')
            ->where('catalog.products.0.available', 6)
            ->where('catalog.products.1.name', 'Beta Tenda')
            ->where('catalog.products.1.available', 4)
            ->where('catalog.packages', null));

    $this->get(route('home', ['tab' => 'bundle'] + $range))
        ->assertOk()
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->component('landing')
            ->where('catalog.products', null)
            ->has('catalog.packages', 1)
            ->where('catalog.packages.0.name', 'Paket Alpha')
            ->where('catalog.packages.0.available', 3));
});
