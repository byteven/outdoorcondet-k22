import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
export const product = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: product.url(args, options),
    method: 'get',
})

product.definition = {
    methods: ["get","head"],
    url: '/alat/{productSlug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
product.url = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { productSlug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    productSlug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        productSlug: args.productSlug,
                }

    return product.definition.url
            .replace('{productSlug}', parsedArgs.productSlug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
product.get = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: product.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
product.head = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: product.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
    const productForm = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: product.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
        productForm.get = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: product.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CatalogDetailController::product
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
        productForm.head = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: product.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    product.form = productForm
/**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
export const packageMethod = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: packageMethod.url(args, options),
    method: 'get',
})

packageMethod.definition = {
    methods: ["get","head"],
    url: '/paket/{packageSlug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
packageMethod.url = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { packageSlug: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    packageSlug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        packageSlug: args.packageSlug,
                }

    return packageMethod.definition.url
            .replace('{packageSlug}', parsedArgs.packageSlug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
packageMethod.get = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: packageMethod.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
packageMethod.head = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: packageMethod.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
    const packageMethodForm = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: packageMethod.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
        packageMethodForm.get = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: packageMethod.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CatalogDetailController::packageMethod
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
        packageMethodForm.head = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: packageMethod.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    packageMethod.form = packageMethodForm
const CatalogDetailController = { product, packageMethod, package: packageMethod }

export default CatalogDetailController