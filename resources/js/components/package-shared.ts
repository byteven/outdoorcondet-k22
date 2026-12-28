import { z } from 'zod';
import { formatRupiah, variantLabel } from '@/components/product-shared';

export type PackageVariantOption = {
    id: number;
    sku: string;
    stock: number;
    rental_price_per_day: number | string;
    is_active?: boolean;
    product?: { id: number; name: string } | null;
    values: { attribute_id: number; value: string }[];
};

export type PackageProductOption = {
    id: number;
    name: string;
    variants: PackageVariantOption[];
};

export type PackageItemRow = {
    id?: number;
    product_id: number;
    allow_variant_selection: boolean;
    product_variant_id: number | null;
    quantity: number;
    is_product_deleted?: boolean;
    product?: {
        id: number;
        name: string;
        deleted_at?: string | null;
        variants?: {
            id: number;
            stock: number;
            rental_price_per_day: number | string;
            is_active: boolean;
        }[];
    } | null;
    variant?: PackageVariantOption | null;
};

export type PackageDurationPriceRow = {
    id?: number;
    duration_days: number;
    price: number | string;
};

export type PackageRow = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    daily_price: string | number;
    deposit_per_package: string | number;
    image_path: string | null;
    is_active: boolean;
    available_stock: number;
    items: PackageItemRow[];
    duration_prices: PackageDurationPriceRow[];
    created_at: string | null;
    updated_at: string | null;
};

export function packageHasDeletedProduct(
    packageRow: Pick<PackageRow, 'items'>,
): boolean {
    return packageRow.items.some((item) => item.is_product_deleted === true);
}

const packageItemSchema = z
    .object({
        product_id: z
            .number({ error: 'Produk item wajib dipilih.' })
            .int()
            .min(1, 'Produk item wajib dipilih.'),
        allow_variant_selection: z.boolean(),
        product_variant_id: z
            .number({ error: 'Varian item wajib dipilih.' })
            .int()
            .min(1, 'Varian item wajib dipilih.')
            .nullable(),
        quantity: z
            .number({ error: 'Jumlah item wajib diisi.' })
            .int()
            .min(1, 'Jumlah item minimal 1.')
            .max(10000, 'Jumlah item maksimal 10000.'),
    })
    .superRefine((item, ctx) => {
        if (!item.allow_variant_selection && item.product_variant_id === null) {
            ctx.addIssue({
                code: 'custom',
                path: ['product_variant_id'],
                message: 'Varian item wajib dipilih.',
            });
        }
    });

const packageDurationPriceSchema = z.object({
    duration_days: z
        .number({ error: 'Durasi wajib diisi.' })
        .int()
        .min(2, 'Durasi minimal 2 hari.')
        .max(365, 'Durasi maksimal 365 hari.'),
    price: z
        .number({ error: 'Harga durasi wajib diisi.' })
        .gt(0, 'Harga durasi harus lebih dari 0.')
        .max(100000000, 'Harga terlalu besar.'),
});

export const packageFormSchema = z.object({
    name: z
        .string({ error: 'Nama paket wajib diisi.' })
        .trim()
        .min(1, 'Nama paket wajib diisi.')
        .max(100, 'Nama paket maksimal 100 karakter.'),
    slug: z
        .string()
        .trim()
        .max(120, 'Slug maksimal 120 karakter.')
        .optional()
        .or(z.literal('')),
    description: z
        .string()
        .trim()
        .max(1000, 'Deskripsi maksimal 1000 karakter.')
        .optional()
        .or(z.literal('')),
    daily_price: z
        .number({ error: 'Harga 1 hari wajib diisi.' })
        .gt(0, 'Harga 1 hari harus lebih dari 0.')
        .max(100000000, 'Harga terlalu besar.'),
    deposit_per_package: z
        .number({ error: 'Deposit wajib diisi.' })
        .min(0, 'Deposit minimal 0.')
        .max(100000000, 'Deposit terlalu besar.'),
    is_active: z.boolean(),
    items: z
        .array(packageItemSchema)
        .min(1, 'Minimal satu item paket wajib diisi.')
        .max(50, 'Maksimal 50 item per paket.')
        .superRefine((items, ctx) => {
            const seen = new Set<number>();

            items.forEach((item, index) => {
                if (item.product_id < 1) {
                    return;
                }

                if (seen.has(item.product_id)) {
                    ctx.addIssue({
                        code: 'custom',
                        path: [index, 'product_id'],
                        message: 'Produk item tidak boleh duplikat.',
                    });
                }

                seen.add(item.product_id);
            });
        }),
    duration_prices: z
        .array(packageDurationPriceSchema)
        .max(20, 'Maksimal 20 opsi durasi.'),
});

export type PackageFormData = z.infer<typeof packageFormSchema>;

export function packageVariantLabel(
    variant: PackageVariantOption,
    productName?: string,
): string {
    const name = productName ?? variant.product?.name ?? variant.sku;

    return `${name} — ${variantLabel(variant)} (${variant.sku}) · stok ${variant.stock}`;
}

export type PackagePriceItem = {
    product_id: number;
    product_variant_id?: number | null;
    allow_variant_selection?: boolean;
    quantity: number;
    product?: { name?: string | null } | null;
    variant?: {
        sku?: string | null;
        product?: { name?: string | null } | null;
    } | null;
};

export type PackagePriceLine = {
    label: string;
    quantity: number;
    unitMin: number;
    unitMax: number;
    subtotalMin: number;
    subtotalMax: number;
    isAvailable: boolean;
    isVariable: boolean;
};

export type PackagePriceBreakdown = {
    lines: PackagePriceLine[];
    min: number;
    max: number;
    hasAvailableItems: boolean;
    hasUnavailableItems: boolean;
    isVariable: boolean;
};

export function calculatePackagePriceBreakdown(
    items: PackagePriceItem[],
    products: PackageProductOption[],
): PackagePriceBreakdown {
    const lines = items.map((item): PackagePriceLine => {
        const product = products.find(
            (candidate) => candidate.id === item.product_id,
        );
        const quantity = Math.max(0, Math.floor(Number(item.quantity) || 0));
        const fallbackLabel =
            product?.name ??
            item.product?.name ??
            item.variant?.product?.name ??
            item.variant?.sku ??
            'Item';

        if (!product) {
            return {
                label: fallbackLabel,
                quantity,
                unitMin: 0,
                unitMax: 0,
                subtotalMin: 0,
                subtotalMax: 0,
                isAvailable: false,
                isVariable: false,
            };
        }

        if (item.allow_variant_selection) {
            const prices = product.variants
                .filter((variant) => variant.is_active !== false)
                .map((variant) => Number(variant.rental_price_per_day))
                .filter((price) => Number.isFinite(price) && price > 0);

            if (prices.length === 0) {
                return {
                    label: `${product.name} — bebas pilih varian`,
                    quantity,
                    unitMin: 0,
                    unitMax: 0,
                    subtotalMin: 0,
                    subtotalMax: 0,
                    isAvailable: false,
                    isVariable: false,
                };
            }

            const unitMin = Math.min(...prices);
            const unitMax = Math.max(...prices);

            return {
                label: `${product.name} — bebas pilih varian`,
                quantity,
                unitMin,
                unitMax,
                subtotalMin: unitMin * quantity,
                subtotalMax: unitMax * quantity,
                isAvailable: true,
                isVariable: unitMin !== unitMax,
            };
        }

        const variant = product.variants.find(
            (candidate) => candidate.id === item.product_variant_id,
        );
        const price = Number(variant?.rental_price_per_day);

        if (!variant || !Number.isFinite(price) || price <= 0) {
            return {
                label: fallbackLabel,
                quantity,
                unitMin: 0,
                unitMax: 0,
                subtotalMin: 0,
                subtotalMax: 0,
                isAvailable: false,
                isVariable: false,
            };
        }

        return {
            label: `${product.name} — ${variantLabel(variant)}`,
            quantity,
            unitMin: price,
            unitMax: price,
            subtotalMin: price * quantity,
            subtotalMax: price * quantity,
            isAvailable: true,
            isVariable: false,
        };
    });

    const availableLines = lines.filter((line) => line.isAvailable);

    if (availableLines.length === 0) {
        return {
            lines,
            min: 0,
            max: 0,
            hasAvailableItems: false,
            hasUnavailableItems: lines.length > 0,
            isVariable: false,
        };
    }

    const min = availableLines.reduce(
        (total, line) => total + line.subtotalMin,
        0,
    );
    const max = availableLines.reduce(
        (total, line) => total + line.subtotalMax,
        0,
    );

    return {
        lines,
        min,
        max,
        hasAvailableItems: true,
        hasUnavailableItems: availableLines.length < lines.length,
        isVariable: min !== max,
    };
}

export function formatPriceRange(min: number, max: number): string {
    if (min === max) {
        return formatRupiah(min);
    }

    return `${formatRupiah(min)} – ${formatRupiah(max)}`;
}

export function getPackagePriceComparison(
    manualPrice: number | string,
    breakdown: PackagePriceBreakdown,
): { tone: 'muted' | 'success' | 'warning'; label: string } | null {
    if (!breakdown.hasAvailableItems) {
        return null;
    }

    const price = Number(manualPrice) || 0;

    if (price <= 0) {
        return null;
    }

    if (!breakdown.isVariable) {
        const original = breakdown.min;
        const difference = original - price;

        if (difference > 0) {
            const percent = Math.round((difference / original) * 100);

            return {
                tone: 'success',
                label: `Hemat ${formatRupiah(difference)} (${percent}%) dari harga asli`,
            };
        }

        if (difference < 0) {
            return {
                tone: 'warning',
                label: `${formatRupiah(-difference)} di atas harga asli`,
            };
        }

        return { tone: 'muted', label: 'Sesuai harga asli' };
    }

    if (price < breakdown.min) {
        const difference = breakdown.min - price;
        const percent = Math.round((difference / breakdown.min) * 100);

        return {
            tone: 'success',
            label: `Hemat ${formatRupiah(difference)} (${percent}%) dari harga asli terendah`,
        };
    }

    if (price > breakdown.max) {
        return {
            tone: 'warning',
            label: `${formatRupiah(price - breakdown.max)} di atas harga asli tertinggi`,
        };
    }

    return { tone: 'muted', label: 'Berada dalam rentang harga asli' };
}
