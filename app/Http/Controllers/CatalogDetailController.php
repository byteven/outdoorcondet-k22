<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\BuildsCatalogPayloads;
use App\Models\CartItem;
use App\Models\Package;
use App\Models\PackageItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Services\AvailabilityService;
use App\UserRole;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CatalogDetailController extends Controller
{
    use BuildsCatalogPayloads;

    private const RELATED_LIMIT = 8;

    /**
     * Show the rental page for a single product (alat).
     */
    public function product(Request $request, string $productSlug): Response
    {
        $product = Product::query()
            ->where('slug', $productSlug)
            ->where('is_active', true)
            ->with([
                'category:id,name,slug',
                'images:id,product_id,image_path,is_primary',
                'variants' => fn ($query) => $query->where('is_active', true)->select([
                    'id',
                    'product_id',
                    'sku',
                    'stock',
                    'rental_price_per_day',
                    'deposit_per_unit',
                ]),
                'variants.durationPrices:id,product_variant_id,duration_days,price',
                'variants.values:id,product_variant_id,attribute_id,value',
                'variants.values.attribute:id,name',
            ])
            ->firstOrFail();

        $range = $this->resolveRentalRange($request);
        $availability = $this->resolveAvailability($range['pickup'], $range['return']);

        $availabilityByVariant = $availability?->batchAvailableStock(
            $product->variants->modelKeys(),
            $range['pickup'],
            $range['return'],
        );

        return Inertia::render('products/show', [
            'filters' => $this->filterDates($range['pickup'], $range['return']),
            'detail' => $this->productPayload($product, $availabilityByVariant),
            'availability' => $this->availableForProductFromMap(
                $product,
                $availabilityByVariant,
            ),
            'in_cart_ids' => $this->inCartIds(
                $request,
                ProductVariant::class,
                $product->variants->modelKeys(),
            ),
            'related' => $this->relatedProducts($product, $range, $availability),
        ]);
    }

    /**
     * Show the rental page for a package (paket/bundle).
     */
    public function package(Request $request, string $packageSlug): Response
    {
        $package = Package::query()
            ->where('slug', $packageSlug)
            ->where('is_active', true)
            ->with([
                'durationPrices:id,package_id,duration_days,price',
                'items:id,package_id,product_id,product_variant_id,allow_variant_selection,quantity',
                'items.product:id,name',
                'items.product.variants' => fn ($query) => $query
                    ->where('is_active', true)
                    ->select([
                        'id',
                        'product_id',
                        'sku',
                        'is_active',
                    ]),
                'items.product.variants.values:id,product_variant_id,attribute_id,value',
                'items.product.variants.values.attribute:id,name',
                'items.variant:id,product_id,sku',
                'items.variant.product:id,name',
                'items.variant.values:id,product_variant_id,attribute_id,value',
                'items.variant.values.attribute:id,name',
            ])
            ->firstOrFail();

        $range = $this->resolveRentalRange($request);
        $availability = $this->resolveAvailability($range['pickup'], $range['return']);
        $selectedVariantIds = $this->resolveSelectedVariants($package, $request);
        $variantAvailability = $availability?->batchAvailableStock(
            $this->selectableVariantIds($package),
            $range['pickup'],
            $range['return'],
        );

        return Inertia::render('products/show', [
            'filters' => $this->filterDates($range['pickup'], $range['return']),
            'detail' => $this->packagePayload($package, $variantAvailability),
            'availability' => $this->availableForPackage(
                $package,
                $availability,
                $range['pickup'],
                $range['return'],
                $selectedVariantIds,
            ),
            'in_cart_ids' => $this->inCartIds($request, Package::class, [$package->id]),
            'related' => $this->relatedProducts(null, $range, $availability),
        ]);
    }

    /**
     * Instantiate the availability service only when a full range is present.
     */
    private function resolveAvailability(?Carbon $pickupDate, ?Carbon $returnDate): ?AvailabilityService
    {
        return ($pickupDate && $returnDate)
            ? app(AvailabilityService::class)
            : null;
    }

    /**
     * Id rentable milik customer yang sudah ada di keranjang. Granularitas
     * keranjang adalah per varian/paket, bukan per produk, sehingga tombol
     * "Lihat Keranjang" hanya berlaku untuk varian yang benar-benar ada
     * di keranjang.
     *
     * @param  array<int, int>  $rentableIds
     * @return array<int, int>
     */
    private function inCartIds(Request $request, string $rentableType, array $rentableIds): array
    {
        $user = $request->user();

        if (! $user || $user->role !== UserRole::Customer || $rentableIds === []) {
            return [];
        }

        return CartItem::query()
            ->where('user_id', $user->id)
            ->where('rentable_type', $rentableType)
            ->whereIn('rentable_id', $rentableIds)
            ->pluck('rentable_id')
            ->all();
    }

    /**
     * Build the full product payload consumed by the detail page.
     *
     * @param  array<int, int>|null  $availabilityByVariant  stok tersedia per variant id
     * @return array<string, mixed>
     */
    private function productPayload(Product $product, ?array $availabilityByVariant = null): array
    {
        return [
            'type' => 'alat',
            'id' => $product->id,
            'name' => $product->name,
            'slug' => $product->slug,
            'description' => $product->description,
            'category' => $product->category ? [
                'id' => $product->category->id,
                'name' => $product->category->name,
                'slug' => $product->category->slug,
            ] : null,
            'images' => $this->galleryImages($product->images),
            'variants' => $product->variants
                ->sortBy('id')
                ->values()
                ->map(fn ($variant): array => [
                    'id' => $variant->id,
                    'sku' => $variant->sku,
                    'stock' => (int) $variant->stock,
                    'available' => $availabilityByVariant === null
                        ? null
                        : (int) ($availabilityByVariant[$variant->id] ?? 0),
                    'rental_price_per_day' => (float) $variant->rental_price_per_day,
                    'deposit_per_unit' => (float) $variant->deposit_per_unit,
                    'values' => $variant->values
                        ->map(fn ($value): array => [
                            'attribute' => $value->attribute?->name,
                            'value' => $value->value,
                        ])
                        ->all(),
                    'duration_prices' => $variant->durationPrices
                        ->sortBy('duration_days')
                        ->values()
                        ->map(fn ($durationPrice): array => [
                            'duration_days' => (int) $durationPrice->duration_days,
                            'price' => (float) $durationPrice->price,
                        ])
                        ->all(),
                ])
                ->all(),
        ];
    }

    /**
     * Build the full package payload consumed by the detail page.
     *
     * @param  array<int, int>|null  $variantAvailability  stok tersedia per variant id
     * @return array<string, mixed>
     */
    private function packagePayload(Package $package, ?array $variantAvailability = null): array
    {
        return [
            'type' => 'bundle',
            'id' => $package->id,
            'name' => $package->name,
            'slug' => $package->slug,
            'description' => $package->description,
            'image' => $package->image_path,
            'daily_price' => (float) $package->daily_price,
            'deposit_per_package' => (float) $package->deposit_per_package,
            'duration_prices' => $package->durationPrices
                ->sortBy('duration_days')
                ->values()
                ->map(fn ($durationPrice): array => [
                    'duration_days' => (int) $durationPrice->duration_days,
                    'price' => (float) $durationPrice->price,
                ])
                ->all(),
            'items' => $package->items
                ->map(fn ($item): array => [
                    'id' => (int) $item->id,
                    'product_id' => (int) $item->product_id,
                    'name' => $item->product?->name ?? $item->variant?->product?->name ?? $item->variant?->sku ?? 'Item',
                    'quantity' => (int) $item->quantity,
                    'allow_variant_selection' => (bool) $item->allow_variant_selection,
                    'variant_name' => $item->allow_variant_selection
                        ? null
                        : $this->variantItemLabel($item->variant),
                    'variant_values' => $item->variant?->values
                        ->map(fn ($value): array => [
                            'attribute' => $value->attribute?->name,
                            'value' => $value->value,
                        ])
                        ->all(),
                    // Opsi varian yang boleh dipilih customer saat item
                    // mengizinkan pemilihan bebas; kosong untuk item varian
                    // tetap.
                    'variant_options' => $item->allow_variant_selection
                        ? $item->product?->variants
                            ->sortBy('id')
                            ->values()
                            ->map(fn ($variant): array => [
                                'id' => (int) $variant->id,
                                'sku' => $variant->sku,
                                'available' => $variantAvailability === null
                                    ? null
                                    : (int) ($variantAvailability[$variant->id] ?? 0),
                                'values' => $variant->values
                                    ->map(fn ($value): array => [
                                        'attribute' => $value->attribute?->name,
                                        'value' => $value->value,
                                    ])
                                    ->all(),
                            ])
                            ->all()
                        : [],
                ])
                ->values()
                ->all(),
        ];
    }

    /**
     * Label varian untuk item paket: nilai atribut varian, bukan kode sku.
     * Contoh: "Bahan Material: Stainless Steel". Fallback ke sku saat
     * varian tidak punya atribut.
     */
    private function variantItemLabel(?ProductVariant $variant): ?string
    {
        if ($variant === null) {
            return null;
        }

        $label = $variant->values
            ->filter(fn ($value): bool => $value->value !== null && $value->value !== '')
            ->map(fn ($value): string => $value->attribute?->name !== null
                ? "{$value->attribute->name}: {$value->value}"
                : $value->value)
            ->implode(' / ');

        return $label !== '' ? $label : $variant->sku;
    }

    /**
     * Id varian aktif milik produk dari item paket yang boleh dipilih bebas.
     *
     * @return array<int, int>
     */
    private function selectableVariantIds(Package $package): array
    {
        return $package->items
            ->filter(fn (PackageItem $item): bool => $item->allow_variant_selection)
            ->flatMap(fn (PackageItem $item): array => $item->product?->variants
                ->filter(fn ($variant): bool => (bool) $variant->is_active)
                ->modelKeys() ?? [])
            ->unique()
            ->values()
            ->all();
    }

    /**
     * Pilihan varian customer untuk item paket, dari query string
     * `selected_variants[<package_item_id>] `. Id yang tidak aktif atau
     * bukan milik produk item paket diabaikan.
     *
     * @return array<int, int> key = package item id, value = product variant id
     */
    private function resolveSelectedVariants(Package $package, Request $request): array
    {
        $requested = $request->query('selected_variants');

        if (! is_array($requested)) {
            return [];
        }

        $resolved = [];

        foreach ($package->items as $item) {
            if (! $item->allow_variant_selection) {
                continue;
            }

            $variantId = $requested[$item->id] ?? null;

            if (! is_numeric($variantId)) {
                continue;
            }

            $variantId = (int) $variantId;

            $belongs = $item->product?->variants
                ->filter(fn ($variant): bool => (bool) $variant->is_active)
                ->contains('id', $variantId) ?? false;

            if ($belongs) {
                $resolved[$item->id] = $variantId;
            }
        }

        return $resolved;
    }

    /**
     * Available stock for a package rental range.
     *
     * @param  array<int, int>  $selectedVariantIds
     */
    private function availableForPackage(
        Package $package,
        ?AvailabilityService $availability,
        ?Carbon $pickupDate,
        ?Carbon $returnDate,
        array $selectedVariantIds = [],
    ): ?int {
        if (! $availability || ! $pickupDate || ! $returnDate) {
            return null;
        }

        return $availability->availablePackageStock(
            $package->id,
            $pickupDate,
            $returnDate,
            $selectedVariantIds,
        );
    }

    /**
     * Other rentable products for the "Peralatan Lainnya" section.
     * Fills up with products from other categories when needed.
     *
     * @param  array{pickup: Carbon|null, return: Carbon|null}  $range
     * @return array<int, array<string, mixed>>
     */
    private function relatedProducts(
        ?Product $product,
        array $range,
        ?AvailabilityService $availability,
    ): array {
        $base = Product::query()
            ->where('is_active', true)
            ->whereHas('variants', fn (Builder $query) => $query->where('is_active', true))
            ->with([
                'category:id,name,slug',
                'images:id,product_id,image_path,is_primary',
                'variants' => fn ($query) => $query->where('is_active', true)->select([
                    'id',
                    'product_id',
                    'stock',
                    'rental_price_per_day',
                    'deposit_per_unit',
                ]),
            ])
            ->orderBy('name');

        if ($product) {
            $base->whereNot('id', $product->id);
        }

        $excludedCategoryIds = $product?->category_id ? [$product->category_id] : [];
        $related = $excludedCategoryIds === []
            ? (clone $base)->limit(self::RELATED_LIMIT)->get()
            : (clone $base)
                ->whereIn('category_id', $excludedCategoryIds)
                ->limit(self::RELATED_LIMIT)
                ->get();

        if ($related->count() < self::RELATED_LIMIT) {
            $fillerIds = $related->pluck('id')
                ->when($product, fn ($ids) => $ids->prepend($product->id))
                ->all();

            $filler = (clone $base)
                ->whereNotIn('id', $fillerIds)
                ->limit(self::RELATED_LIMIT - $related->count())
                ->get();

            $related = $related->concat($filler);
        }

        $availabilityByVariant = null;

        if ($availability && $range['pickup'] && $range['return']) {
            $variantIds = $related
                ->flatMap(fn (Product $item): array => $item->variants
                    ->pluck('id')
                    ->all())
                ->unique()
                ->values()
                ->all();

            $availabilityByVariant = $availability->batchAvailableStock(
                $variantIds,
                $range['pickup'],
                $range['return'],
            );
        }

        return $related
            ->values()
            ->map(fn (Product $item): array => $this->productCardPayload(
                $item,
                $this->availableForProductFromMap($item, $availabilityByVariant),
            ))
            ->all();
    }
}
