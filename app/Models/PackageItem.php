<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $package_id
 * @property int $product_id
 * @property int|null $product_variant_id
 * @property bool $allow_variant_selection
 * @property int $quantity
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['package_id', 'product_id', 'product_variant_id', 'allow_variant_selection', 'quantity'])]
class PackageItem extends Model
{
    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'allow_variant_selection' => 'boolean',
            'quantity' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<Package, $this>
     */
    public function package(): BelongsTo
    {
        return $this->belongsTo(Package::class);
    }

    /**
     * @return BelongsTo<Product, $this>
     */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * @return BelongsTo<ProductVariant, $this>
     */
    public function variant(): BelongsTo
    {
        return $this->belongsTo(ProductVariant::class, 'product_variant_id');
    }

    /**
     * Whether produk yang direferensikan item ini sudah dihapus (soft delete).
     * Relasi product bisa saja sudah dimuat dengan withTrashed() untuk admin.
     */
    public function isProductDeleted(): bool
    {
        $product = $this->relationLoaded('product')
            ? $this->product
            : Product::withTrashed()->find($this->product_id);

        return $product === null || $product->trashed();
    }
}
