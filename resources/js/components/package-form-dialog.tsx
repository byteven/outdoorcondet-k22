import { router, usePage } from '@inertiajs/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertTriangle, Plus, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { FormattedNumberInput } from '@/components/ui/formatted-number-input';
import {
    FormAction,
    FormField,
    FormGrid,
} from '@/components/form-field';
import { FormStepper } from '@/components/form-stepper';
import InputError from '@/components/input-error';
import {
    calculatePackagePriceBreakdown,
    formatPriceRange,
    getPackagePriceComparison,
    packageFormSchema,
    packageVariantLabel,
    type PackageFormData,
    type PackageProductOption,
    type PackageRow,
} from '@/components/package-shared';
import { ActiveSwitch } from '@/components/product-detail-dialog';
import { validateImageFiles } from '@/components/product-shared';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { useStorageUrl } from '@/hooks/use-storage-url';
import { store, update } from '@/routes/admin/packages';

const STEPS = [
    { label: 'Info paket' },
    { label: 'Komposisi' },
    { label: 'Harga & deposit' },
] as const;

function emptyForm(): PackageFormData {
    return {
        name: '',
        slug: '',
        description: '',
        daily_price: 0,
        deposit_per_package: 0,
        is_active: true,
        items: [
            {
                product_id: 0,
                allow_variant_selection: false,
                product_variant_id: null,
                quantity: 1,
            },
        ],
        duration_prices: [],
    };
}

export function PackageFormDialog({
    products,
    package: packageRow = null,
    open: controlledOpen,
    onOpenChange,
    trigger,
}: {
    products: PackageProductOption[];
    package?: PackageRow | null;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    trigger?: ReactNode;
}) {
    const storageUrl = useStorageUrl();
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [processing, setProcessing] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageError, setImageError] = useState<string | null>(null);
    const [removeImage, setRemoveImage] = useState(false);
    const [followOriginalPrice, setFollowOriginalPrice] = useState(true);
    const serverErrors =
        (usePage().props.errors?.packageForm ?? {}) as Record<string, string>;

    const open = isControlled ? controlledOpen : internalOpen;
    const isEdit = packageRow !== null;

    const {
        register,
        control,
        handleSubmit,
        reset,
        watch,
        trigger: validate,
        setValue,
        formState: { errors },
    } = useForm<PackageFormData>({
        resolver: zodResolver(packageFormSchema),
        defaultValues: emptyForm(),
    });

    const {
        fields: itemFields,
        append: appendItem,
        remove: removeItem,
    } = useFieldArray({ control, name: 'items' });

    const {
        fields: durationFields,
        append: appendDuration,
        remove: removeDuration,
    } = useFieldArray({ control, name: 'duration_prices' });

    const watchedItems = watch('items') ?? [];
    const watchedDailyPrice = watch('daily_price');
    const priceBreakdown = calculatePackagePriceBreakdown(
        watchedItems,
        products,
    );
    const priceComparison = getPackagePriceComparison(
        watchedDailyPrice,
        priceBreakdown,
    );
    const hasInvalidComposition = watchedItems.some((item) => {
        if (!item || !item.product_id) {
            return false;
        }

        const product = products.find(
            (candidate) => candidate.id === item.product_id,
        );

        if (!product) {
            return true;
        }

        if (
            !item.allow_variant_selection &&
            item.product_variant_id !== null
        ) {
            return !product.variants.some(
                (variant) => variant.id === item.product_variant_id,
            );
        }

        return false;
    });

    const imagePreview = useMemo(
        () => (imageFile ? URL.createObjectURL(imageFile) : null),
        [imageFile],
    );

    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    useEffect(() => {
        if (!open) {
            return;
        }

        if (packageRow) {
            reset({
                name: packageRow.name,
                slug: packageRow.slug,
                description: packageRow.description ?? '',
                daily_price: Number(packageRow.daily_price),
                deposit_per_package: Number(packageRow.deposit_per_package),
                is_active: packageRow.is_active,
                items: packageRow.items.map((item) => ({
                    product_id: item.product_id,
                    allow_variant_selection: item.allow_variant_selection,
                    product_variant_id: item.product_variant_id,
                    quantity: item.quantity,
                })),
                duration_prices: packageRow.duration_prices.map((price) => ({
                    duration_days: price.duration_days,
                    price: Number(price.price),
                })),
            });
        } else {
            reset(emptyForm());
        }

        setStep(0);
        setImageFile(null);
        setImageError(null);
        setRemoveImage(false);
        setFollowOriginalPrice(packageRow === null);
    }, [open, packageRow, reset]);

    useEffect(() => {
        if (
            !open ||
            !followOriginalPrice ||
            !priceBreakdown.hasAvailableItems
        ) {
            return;
        }

        setValue('daily_price', priceBreakdown.min, { shouldDirty: true });
    }, [
        open,
        followOriginalPrice,
        priceBreakdown.hasAvailableItems,
        priceBreakdown.min,
        setValue,
    ]);

    const setOpen = (next: boolean) => {
        if (!isControlled) {
            setInternalOpen(next);
        }

        onOpenChange?.(next);
    };

    const closeDialog = (next: boolean) => {
        setOpen(next);

        if (!next) {
            setStep(0);
            setImageFile(null);
            setImageError(null);
            setRemoveImage(false);
            reset(emptyForm());
        }
    };

    const nextStep = async () => {
        if (step === 0) {
            const valid = await validate(['name', 'slug', 'description']);
            if (valid) {
                setStep(1);
            }
            return;
        }

        if (step === 1) {
            const valid = await validate('items');
            if (valid) {
                setStep(2);
            }
            return;
        }
    };

    const onPickImage = (list: FileList | null) => {
        const file = list?.[0];

        if (!file) {
            return;
        }

        const error = validateImageFiles([file]);

        setImageError(error);
        setImageFile(error ? null : file);

        if (!error) {
            setRemoveImage(false);
        }
    };

    const onSubmit = (data: PackageFormData) => {
        const formData = new FormData();
        formData.append('name', data.name);

        if (data.slug) {
            formData.append('slug', data.slug);
        }

        if (data.description) {
            formData.append('description', data.description);
        }

        formData.append('daily_price', String(data.daily_price));
        formData.append(
            'deposit_per_package',
            String(data.deposit_per_package ?? 0),
        );
        formData.append('is_active', data.is_active ? '1' : '0');

        data.items.forEach((item, i) => {
            formData.append(`items[${i}][product_id]`, String(item.product_id));
            formData.append(
                `items[${i}][allow_variant_selection]`,
                item.allow_variant_selection ? '1' : '0',
            );
            formData.append(`items[${i}][quantity]`, String(item.quantity));

            if (!item.allow_variant_selection && item.product_variant_id) {
                formData.append(
                    `items[${i}][product_variant_id]`,
                    String(item.product_variant_id),
                );
            }
        });

        (data.duration_prices ?? []).forEach((price, i) => {
            formData.append(
                `duration_prices[${i}][duration_days]`,
                String(price.duration_days),
            );
            formData.append(
                `duration_prices[${i}][price]`,
                String(price.price),
            );
        });

        if (imageFile) {
            formData.append('image', imageFile);
        }

        if (removeImage) {
            formData.append('remove_image', '1');
        }

        const options = {
            forceFormData: true,
            errorBag: 'packageForm',
            preserveState: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onError: (errs: Record<string, string>) => {
                const keys = Object.keys(errs);
                if (
                    keys.some((key) =>
                        [
                            'name',
                            'slug',
                            'description',
                            'image',
                            'is_active',
                        ].includes(key),
                    )
                ) {
                    setStep(0);
                } else if (keys.some((key) => key.startsWith('items'))) {
                    setStep(1);
                } else if (
                    keys.some(
                        (key) =>
                            key.startsWith('duration_prices') ||
                            key === 'daily_price' ||
                            key === 'deposit_per_package',
                    )
                ) {
                    setStep(2);
                }
            },
            onSuccess: () => {
                closeDialog(false);
                router.reload();
            },
        };

        if (isEdit && packageRow) {
            formData.append('_method', 'put');
            router.post(update(packageRow.id).url, formData, options);
        } else {
            router.post(store.url(), formData, options);
        }
    };

    const previewSrc =
        imagePreview ??
        (!removeImage && packageRow?.image_path
            ? storageUrl(packageRow.image_path)
            : null);

    return (
        <Dialog open={open} onOpenChange={closeDialog}>
            {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
            <DialogContent className="flex max-h-[90dvh] flex-col overflow-hidden sm:max-w-2xl">
                <DialogHeader className="shrink-0">
                    <DialogTitle>
                        {isEdit ? 'Ubah paket' : 'Tambah paket baru'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? 'Ubah info, komposisi, harga, atau gambar paket.'
                            : 'Isi info paket, komposisi produk, lalu atur harga dan deposit.'}
                    </DialogDescription>
                </DialogHeader>

                <div className="shrink-0 px-1 py-2">
                    <FormStepper steps={[...STEPS]} currentStep={step} />
                </div>

                <form
                    id="package-form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--color-border)_transparent] overflow-y-auto px-1 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border"
                >
                    {step === 0 && (
                        <div className="flex flex-col gap-4 py-2 pb-6">
                            <FormGrid className="md:grid-cols-2">
                                <FormField
                                    htmlFor="package-name"
                                    label={
                                        <>
                                            Nama paket{' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </>
                                    }
                                    messages={
                                        <InputError
                                            message={
                                                errors.name?.message ??
                                                serverErrors.name
                                            }
                                        />
                                    }
                                >
                                    <Input
                                        id="package-name"
                                        type="text"
                                        placeholder="Contoh: Paket Camping Dasar"
                                        disabled={processing}
                                        {...register('name')}
                                    />
                                </FormField>
                                <FormField
                                    htmlFor="package-slug"
                                    label="Slug URL"
                                    messages={
                                        <InputError
                                            message={
                                                errors.slug?.message ??
                                                serverErrors.slug
                                            }
                                        />
                                    }
                                >
                                    <Input
                                        id="package-slug"
                                        type="text"
                                        placeholder={
                                            watch('name')
                                                ? watch('name')
                                                      .toLowerCase()
                                                      .replace(/[^\w ]+/g, '')
                                                      .replace(/ +/g, '-')
                                                : 'otomatis dari nama'
                                        }
                                        disabled={processing}
                                        {...register('slug')}
                                    />
                                </FormField>
                            </FormGrid>

                            <div className="grid gap-2">
                                <Label htmlFor="package-description">
                                    Deskripsi
                                </Label>
                                <textarea
                                    id="package-description"
                                    rows={3}
                                    placeholder="Isi paket, kapasitas, dan kelengkapan..."
                                    disabled={processing}
                                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    {...register('description')}
                                />
                                <InputError
                                    message={
                                        errors.description?.message ??
                                        serverErrors.description
                                    }
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="package-image">
                                    Gambar paket
                                </Label>
                                {previewSrc ? (
                                    <div className="flex items-center gap-3 rounded-lg border border-border p-2">
                                        <img
                                            src={previewSrc}
                                            alt="Pratinjau paket"
                                            className="size-16 shrink-0 rounded-md border border-border object-cover"
                                        />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium">
                                                {imageFile
                                                    ? imageFile.name
                                                    : 'Gambar tersimpan'}
                                            </p>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                disabled={processing}
                                                onClick={() => {
                                                    if (imageFile) {
                                                        setImageFile(null);
                                                    } else {
                                                        setRemoveImage(true);
                                                    }
                                                }}
                                            >
                                                <Trash2 />
                                                {imageFile
                                                    ? 'Batalkan unggahan'
                                                    : 'Hapus gambar'}
                                            </Button>
                                        </div>
                                    </div>
                                ) : null}
                                <Input
                                    id="package-image"
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    disabled={processing}
                                    onChange={(e) =>
                                        onPickImage(e.target.files)
                                    }
                                />
                                <p className="text-xs text-muted-foreground">
                                    Format JPG, PNG, atau WebP, maksimal 2 MB.
                                </p>
                                <InputError
                                    message={imageError ?? serverErrors.image}
                                />
                            </div>

                            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-border p-3 text-sm">
                                <span className="flex flex-col">
                                    <span className="font-medium text-foreground">
                                        Tampilkan di katalog
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {watch('is_active')
                                            ? 'Paket aktif dan dapat disewa oleh pelanggan'
                                            : 'Paket nonaktif dan disembunyikan dari katalog'}
                                    </span>
                                </span>
                                <ActiveSwitch
                                    checked={watch('is_active')}
                                    onChange={(next) =>
                                        setValue('is_active', next, {
                                            shouldDirty: true,
                                        })
                                    }
                                    disabled={processing}
                                    label="Status aktif paket"
                                />
                            </label>
                        </div>
                    )}

                    {step === 1 && (
                        <div className="flex flex-col gap-4 py-2 pb-6">
                            <div>
                                <p className="text-sm font-semibold">
                                    Komposisi paket
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Pilih produk dan jumlahnya. Satu produk
                                    hanya boleh muncul sekali dalam paket.
                                </p>
                            </div>

                            {hasInvalidComposition && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
                                >
                                    <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                                    <p>
                                        Paket memuat produk atau varian yang
                                        sudah dihapus. Ganti atau hapus item
                                        tersebut sebelum menyimpan perubahan.
                                    </p>
                                </div>
                            )}

                            {itemFields.map((field, i) => {
                                const productId = watch(
                                    `items.${i}.product_id`,
                                );
                                const allowSelection = watch(
                                    `items.${i}.allow_variant_selection`,
                                );
                                const variantId = watch(
                                    `items.${i}.product_variant_id`,
                                );
                                const selectedProduct = products.find(
                                    (product) => product.id === productId,
                                );
                                const selectedVariant =
                                    selectedProduct?.variants.find(
                                        (variant) => variant.id === variantId,
                                    );
                                const isProductDeleted =
                                    productId > 0 && !selectedProduct;
                                const deletedProductName = isProductDeleted
                                    ? (packageRow?.items.find(
                                          (item) =>
                                              item.product_id === productId,
                                      )?.product?.name ?? 'Produk')
                                    : null;
                                const isVariantMissing =
                                    !allowSelection &&
                                    selectedProduct !== undefined &&
                                    variantId !== null &&
                                    !selectedVariant;
                                const activeStock =
                                    selectedProduct?.variants
                                        .filter(
                                            (variant) =>
                                                variant.is_active !== false,
                                        )
                                        .reduce(
                                            (total, variant) =>
                                                total + variant.stock,
                                            0,
                                        ) ?? 0;

                                return (
                                    <div
                                        key={field.id}
                                        className="flex flex-col gap-3 rounded-lg border border-border p-4"
                                    >
                                        <FormGrid className="gap-x-3 gap-y-3 sm:grid-cols-[1fr_120px_auto]">
                                            <FormField
                                                label={
                                                    <>
                                                        Produk{' '}
                                                        <span className="text-destructive">
                                                            *
                                                        </span>
                                                    </>
                                                }
                                                labelClassName="text-xs"
                                                messages={
                                                    <>
                                                        <InputError
                                                            message={
                                                                errors.items?.[i]
                                                                    ?.product_id
                                                                    ?.message ??
                                                                serverErrors[
                                                                    `items.${i}.product_id`
                                                                ]
                                                            }
                                                        />
                                                        {isProductDeleted && (
                                                            <p className="flex items-center gap-1 text-xs text-destructive">
                                                                <AlertTriangle className="size-3.5 shrink-0" />
                                                                Produk sudah
                                                                dihapus. Pilih
                                                                produk pengganti
                                                                atau hapus item
                                                                ini.
                                                            </p>
                                                        )}
                                                    </>
                                                }
                                            >
                                                <Select
                                                    value={
                                                        productId
                                                            ? String(productId)
                                                            : ''
                                                    }
                                                    onValueChange={(value) => {
                                                        const nextProduct =
                                                            products.find(
                                                                (product) =>
                                                                    product.id ===
                                                                    Number(
                                                                        value,
                                                                    ),
                                                            );

                                                        setValue(
                                                            `items.${i}.product_id`,
                                                            Number(value),
                                                            {
                                                                shouldDirty: true,
                                                                shouldValidate: true,
                                                            },
                                                        );
                                                        setValue(
                                                            `items.${i}.product_variant_id`,
                                                            null,
                                                            {
                                                                shouldDirty: true,
                                                                shouldValidate: true,
                                                            },
                                                        );

                                                        if (
                                                            !nextProduct ||
                                                            nextProduct.variants
                                                                .length === 0
                                                        ) {
                                                            setValue(
                                                                `items.${i}.allow_variant_selection`,
                                                                false,
                                                                {
                                                                    shouldDirty: true,
                                                                },
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <SelectTrigger className="w-full">
                                                        <SelectValue placeholder="Pilih produk" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {isProductDeleted && (
                                                            <SelectItem
                                                                value={String(
                                                                    productId,
                                                                )}
                                                                disabled
                                                            >
                                                                {
                                                                    deletedProductName
                                                                }{' '}
                                                                (sudah dihapus)
                                                            </SelectItem>
                                                        )}
                                                        {products.map(
                                                            (product) => (
                                                                <SelectItem
                                                                    key={
                                                                        product.id
                                                                    }
                                                                    value={String(
                                                                        product.id,
                                                                    )}
                                                                >
                                                                    {
                                                                        product.name
                                                                    }
                                                                </SelectItem>
                                                            ),
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                            </FormField>
                                            <FormField
                                                label="Jumlah"
                                                labelClassName="text-xs"
                                                messages={
                                                    <InputError
                                                        message={
                                                            errors.items?.[i]
                                                                ?.quantity
                                                                ?.message ??
                                                            serverErrors[
                                                                `items.${i}.quantity`
                                                            ]
                                                        }
                                                    />
                                                }
                                            >
                                                <Input
                                                    type="number"
                                                    min={1}
                                                    disabled={processing}
                                                    {...register(
                                                        `items.${i}.quantity`,
                                                        {
                                                            valueAsNumber: true,
                                                        },
                                                    )}
                                                />
                                            </FormField>
                                            <FormAction>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="sm"
                                                    disabled={
                                                        processing ||
                                                        itemFields.length <= 1
                                                    }
                                                    onClick={() =>
                                                        removeItem(i)
                                                    }
                                                >
                                                    <Trash2 />
                                                </Button>
                                            </FormAction>
                                        </FormGrid>

                                        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-md border border-border/60 p-3 text-sm">
                                            <span className="flex flex-col">
                                                <span className="font-medium">
                                                    Pelanggan bebas memilih
                                                    varian
                                                </span>
                                                <span className="text-xs text-muted-foreground">
                                                    Jika aktif, varian dipilih
                                                    pelanggan saat checkout.
                                                </span>
                                            </span>
                                            <ActiveSwitch
                                                checked={allowSelection}
                                                onChange={(next) => {
                                                    setValue(
                                                        `items.${i}.allow_variant_selection`,
                                                        next,
                                                        {
                                                            shouldDirty: true,
                                                            shouldValidate: true,
                                                        },
                                                    );

                                                    if (next) {
                                                        setValue(
                                                            `items.${i}.product_variant_id`,
                                                            null,
                                                            {
                                                                shouldDirty: true,
                                                                shouldValidate: true,
                                                            },
                                                        );
                                                    }
                                                }}
                                                disabled={
                                                    processing ||
                                                    !selectedProduct ||
                                                    selectedProduct.variants
                                                        .length === 0
                                                }
                                                label={`Pemilihan varian item ${i + 1}`}
                                            />
                                        </label>

                                        {!allowSelection && (
                                            <div className="grid gap-1">
                                                <Label className="text-xs">
                                                    Varian{' '}
                                                    <span className="text-destructive">
                                                        *
                                                    </span>
                                                </Label>
                                                <Select
                                                    value={
                                                        variantId
                                                            ? String(variantId)
                                                            : ''
                                                    }
                                                    onValueChange={(value) =>
                                                        setValue(
                                                            `items.${i}.product_variant_id`,
                                                            Number(value),
                                                            {
                                                                shouldDirty: true,
                                                                shouldValidate: true,
                                                            },
                                                        )
                                                    }
                                                    disabled={
                                                        processing ||
                                                        !selectedProduct ||
                                                        selectedProduct.variants
                                                            .length === 0
                                                    }
                                                >
                                                    <SelectTrigger className="w-full">
                                                        <SelectValue
                                                            placeholder={
                                                                selectedProduct
                                                                    ? 'Pilih varian'
                                                                    : 'Pilih produk dulu'
                                                            }
                                                        />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {(
                                                            selectedProduct?.variants ??
                                                            []
                                                        ).map((variant) => (
                                                            <SelectItem
                                                                key={variant.id}
                                                                value={String(
                                                                    variant.id,
                                                                )}
                                                            >
                                                                {packageVariantLabel(
                                                                    variant,
                                                                    selectedProduct?.name,
                                                                )}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <InputError
                                                    message={
                                                        errors.items?.[i]
                                                            ?.product_variant_id
                                                            ?.message ??
                                                        serverErrors[
                                                            `items.${i}.product_variant_id`
                                                        ]
                                                    }
                                                />
                                                {isVariantMissing && (
                                                    <p className="flex items-center gap-1 text-xs text-destructive">
                                                        <AlertTriangle className="size-3.5 shrink-0" />
                                                        Varian sudah dihapus.
                                                        Pilih varian lain.
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        {!allowSelection && selectedVariant && (
                                            <p className="text-xs text-muted-foreground">
                                                Stok varian:{' '}
                                                {selectedVariant.stock} unit
                                            </p>
                                        )}

                                        {allowSelection && selectedProduct && (
                                            <p className="text-xs text-muted-foreground">
                                                Stok seluruh varian aktif:{' '}
                                                {activeStock} unit. Pelanggan
                                                memilih varian saat checkout.
                                            </p>
                                        )}

                                        {selectedProduct &&
                                            selectedProduct.variants.length ===
                                                0 && (
                                                <p className="text-xs text-muted-foreground">
                                                    Produk ini belum memiliki
                                                    varian.
                                                </p>
                                            )}
                                    </div>
                                );
                            })}

                            <InputError
                                message={
                                    errors.items?.message ??
                                    errors.items?.root?.message ??
                                    serverErrors.items
                                }
                            />

                            {products.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada produk. Tambahkan produk terlebih
                                    dahulu.
                                </p>
                            )}

                            <div>
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={
                                        processing ||
                                        itemFields.length >= 50 ||
                                        products.length === 0
                                    }
                                    onClick={() =>
                                        appendItem({
                                            product_id: 0,
                                            allow_variant_selection: false,
                                            product_variant_id: null,
                                            quantity: 1,
                                        })
                                    }
                                >
                                    <Plus />
                                    Tambah item
                                </Button>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="flex flex-col gap-6 py-2 pb-6">
                            <div className="flex flex-col gap-2 rounded-lg border border-border p-4">
                                <div>
                                    <p className="text-sm font-semibold">
                                        Rincian harga asli per hari
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Penjumlahan harga sewa harian item
                                        sesuai harga varian saat ini.
                                    </p>
                                </div>

                                {priceBreakdown.lines.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        Belum ada item paket.
                                    </p>
                                ) : (
                                    <div className="flex flex-col gap-1.5">
                                        {priceBreakdown.lines.map(
                                            (line, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-start justify-between gap-3 text-sm"
                                                >
                                                    <span className="min-w-0 flex-1 text-muted-foreground">
                                                        {line.label}
                                                    </span>
                                                    <span className="shrink-0 text-right">
                                                        {line.isAvailable ? (
                                                            <>
                                                                {formatPriceRange(
                                                                    line.unitMin,
                                                                    line.unitMax,
                                                                )}{' '}
                                                                ×{' '}
                                                                {line.quantity}{' '}
                                                                ={' '}
                                                                <span className="font-medium text-foreground">
                                                                    {formatPriceRange(
                                                                        line.subtotalMin,
                                                                        line.subtotalMax,
                                                                    )}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-destructive">
                                                                Harga tidak
                                                                tersedia
                                                            </span>
                                                        )}
                                                    </span>
                                                </div>
                                            ),
                                        )}
                                        <div className="mt-1 flex items-center justify-between gap-3 border-t border-border pt-2 text-sm">
                                            <span className="font-medium">
                                                Harga asli per hari
                                            </span>
                                            <span className="font-semibold">
                                                {priceBreakdown.hasAvailableItems
                                                    ? formatPriceRange(
                                                          priceBreakdown.min,
                                                          priceBreakdown.max,
                                                      )
                                                    : '-'}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {priceBreakdown.hasUnavailableItems && (
                                    <p className="text-xs text-destructive">
                                        Sebagian item tidak memiliki harga
                                        varian yang tersedia.
                                    </p>
                                )}
                                {priceBreakdown.isVariable &&
                                    priceBreakdown.hasAvailableItems && (
                                        <p className="text-xs text-muted-foreground">
                                            Rentang terjadi karena item bebas
                                            pilih varian memiliki harga
                                            berbeda.
                                        </p>
                                    )}
                            </div>

                            <FormGrid className="md:grid-cols-2">
                                <FormField
                                    htmlFor="package-daily-price"
                                    label={
                                        <>
                                            Harga 1 hari (Rp){' '}
                                            <span className="text-destructive">
                                                *
                                            </span>
                                        </>
                                    }
                                    labelAction={
                                        priceBreakdown.hasAvailableItems &&
                                        (!followOriginalPrice ||
                                            Number(watchedDailyPrice) !==
                                                priceBreakdown.min) ? (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    setFollowOriginalPrice(
                                                        true,
                                                    );
                                                    setValue(
                                                        'daily_price',
                                                        priceBreakdown.min,
                                                        {
                                                            shouldDirty: true,
                                                            shouldValidate: true,
                                                        },
                                                    );
                                                }}
                                            >
                                                Gunakan harga asli
                                            </Button>
                                        ) : null
                                    }
                                    messages={
                                        <>
                                            {followOriginalPrice &&
                                            priceBreakdown.hasAvailableItems ? (
                                                <p className="text-xs text-muted-foreground">
                                                    Terisi otomatis dari harga
                                                    asli (harga terendah bila
                                                    berupa rentang). Anda tetap
                                                    dapat mengisi harga sendiri.
                                                </p>
                                            ) : priceBreakdown.hasAvailableItems ? (
                                                <p className="text-xs text-muted-foreground">
                                                    Harga diisi manual. Klik
                                                    "Gunakan harga asli" untuk
                                                    mengikuti penjumlahan harga
                                                    item.
                                                </p>
                                            ) : null}
                                            {priceComparison && (
                                                <p
                                                    className={
                                                        priceComparison.tone ===
                                                        'success'
                                                            ? 'text-xs font-medium text-success'
                                                            : priceComparison.tone ===
                                                                'warning'
                                                              ? 'text-xs font-medium text-warning'
                                                              : 'text-xs text-muted-foreground'
                                                    }
                                                >
                                                    {priceComparison.label}
                                                </p>
                                            )}
                                            <InputError
                                                message={
                                                    errors.daily_price?.message ??
                                                    serverErrors.daily_price
                                                }
                                            />
                                        </>
                                    }
                                >
                                    <Controller
                                        control={control}
                                        name="daily_price"
                                        render={({ field }) => (
                                            <FormattedNumberInput
                                                id="package-daily-price"
                                                value={field.value}
                                                onValueChange={(value) => {
                                                    field.onChange(value);
                                                    setFollowOriginalPrice(
                                                        false,
                                                    );
                                                }}
                                                disabled={processing}
                                                placeholder="Contoh: 95.000"
                                            />
                                        )}
                                    />
                                </FormField>
                                <FormField
                                    htmlFor="package-deposit"
                                    label="Deposit per paket (Rp)"
                                    messages={
                                        <InputError
                                            message={
                                                errors.deposit_per_package
                                                    ?.message ??
                                                serverErrors.deposit_per_package
                                            }
                                        />
                                    }
                                >
                                    <Controller
                                        control={control}
                                        name="deposit_per_package"
                                        render={({ field }) => (
                                            <FormattedNumberInput
                                                id="package-deposit"
                                                value={field.value}
                                                onValueChange={field.onChange}
                                                disabled={processing}
                                                placeholder="Contoh: 150.000"
                                            />
                                        )}
                                    />
                                </FormField>
                            </FormGrid>

                            <div className="flex flex-col gap-2 rounded-lg border border-border p-4">
                                <div>
                                    <p className="text-sm font-semibold">
                                        Harga per durasi
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        Tentukan harga total paket untuk durasi
                                        tertentu, misalnya 3 hari = Rp140.000.
                                    </p>
                                </div>

                                {durationFields.map((field, i) => (
                                    <FormGrid
                                        key={field.id}
                                        className="grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-x-2 gap-y-2"
                                    >
                                        <FormField
                                            label="Durasi (hari)"
                                            labelClassName="text-xs"
                                            messages={
                                                <InputError
                                                    message={
                                                        errors.duration_prices?.[
                                                            i
                                                        ]?.duration_days
                                                            ?.message ??
                                                        serverErrors[
                                                            `duration_prices.${i}.duration_days`
                                                        ]
                                                    }
                                                />
                                            }
                                        >
                                            <Input
                                                type="number"
                                                min={2}
                                                placeholder="Contoh: 3"
                                                disabled={processing}
                                                {...register(
                                                    `duration_prices.${i}.duration_days`,
                                                    {
                                                        valueAsNumber: true,
                                                    },
                                                )}
                                            />
                                        </FormField>
                                        <FormField
                                            label="Harga total (Rp)"
                                            labelClassName="text-xs"
                                            messages={
                                                <InputError
                                                    message={
                                                        errors.duration_prices?.[
                                                            i
                                                        ]?.price?.message ??
                                                        serverErrors[
                                                            `duration_prices.${i}.price`
                                                        ]
                                                    }
                                                />
                                            }
                                        >
                                            <Controller
                                                control={control}
                                                name={`duration_prices.${i}.price`}
                                                render={({ field }) => (
                                                    <FormattedNumberInput
                                                        id={`package-duration-price-${i}`}
                                                        value={field.value}
                                                        onValueChange={field.onChange}
                                                        disabled={processing}
                                                        placeholder="Contoh: 140.000"
                                                    />
                                                )}
                                            />
                                        </FormField>
                                        <FormAction>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                disabled={processing}
                                                onClick={() =>
                                                    removeDuration(i)
                                                }
                                            >
                                                <Trash2 />
                                            </Button>
                                        </FormAction>
                                    </FormGrid>
                                ))}

                                <InputError
                                    message={
                                        errors.duration_prices?.message ??
                                        errors.duration_prices?.root?.message ??
                                        serverErrors.duration_prices
                                    }
                                />

                                <div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        disabled={
                                            processing ||
                                            durationFields.length >= 20
                                        }
                                        onClick={() =>
                                            appendDuration({
                                                duration_days: 2,
                                                price: 0,
                                            })
                                        }
                                    >
                                        <Plus />
                                        Tambah durasi
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </form>

                <DialogFooter className="shrink-0 sm:justify-between">
                    <div>
                        {step > 0 && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() =>
                                    setStep((current) => current - 1)
                                }
                                disabled={processing}
                            >
                                Kembali
                            </Button>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={processing}
                            >
                                Batal
                            </Button>
                        </DialogClose>
                        {step < STEPS.length - 1 ? (
                            <Button
                                key="package-next"
                                type="button"
                                onClick={nextStep}
                                disabled={
                                    processing ||
                                    (step === 1 && hasInvalidComposition)
                                }
                            >
                                Lanjut
                            </Button>
                        ) : (
                            <Button
                                key="package-submit"
                                type="submit"
                                form="package-form"
                                disabled={processing || hasInvalidComposition}
                            >
                                {processing ? (
                                    <Spinner className="size-4" />
                                ) : null}
                                {isEdit ? 'Simpan perubahan' : 'Simpan paket'}
                            </Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
