import type { HTMLAttributes, ReactNode } from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

/**
 * Grid untuk baris field form. Setiap `FormField` berbagi track label,
 * kontrol, dan pesan sehingga pesan tambahan tidak menggeser kontrol
 * pada kolom sebelahnya.
 */
export function FormGrid({
    className,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                'grid grid-cols-1 gap-x-4 gap-y-4',
                className,
            )}
            {...props}
        />
    );
}

type FormFieldProps = {
    label?: ReactNode;
    htmlFor?: string;
    labelAction?: ReactNode;
    messages?: ReactNode;
    className?: string;
    labelClassName?: string;
    children: ReactNode;
};

export function FormField({
    label,
    htmlFor,
    labelAction,
    messages,
    className,
    labelClassName,
    children,
}: FormFieldProps) {
    return (
        <div
            className={cn(
                'row-span-3 grid grid-rows-subgrid gap-y-1.5',
                className,
            )}
        >
            <div className="flex min-h-5 items-center justify-between gap-2">
                {label ? (
                    <Label htmlFor={htmlFor} className={labelClassName}>
                        {label}
                    </Label>
                ) : (
                    <span aria-hidden="true" />
                )}
                {labelAction}
            </div>
            <div className="min-w-0">{children}</div>
            <div className="grid gap-1.5 empty:hidden">{messages}</div>
        </div>
    );
}

type FormActionProps = {
    children: ReactNode;
    className?: string;
};

/**
 * Aksi baris (mis. tombol hapus) yang sejajar dengan baris kontrol input,
 * bukan dengan bagian bawah pesan field.
 */
export function FormAction({ children, className }: FormActionProps) {
    return (
        <div className="row-span-3 grid grid-rows-subgrid gap-y-1.5">
            <span aria-hidden="true" />
            <div className={cn('flex items-end justify-end', className)}>
                {children}
            </div>
            <span aria-hidden="true" />
        </div>
    );
}
