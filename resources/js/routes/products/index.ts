import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
export const show = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/alat/{productSlug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
show.url = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{productSlug}', parsedArgs.productSlug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
show.get = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
show.head = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
    const showForm = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
        showForm.get = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:28
 * @route '/alat/{productSlug}'
 */
        showForm.head = (args: { productSlug: string | number } | [productSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const products = {
    show: Object.assign(show, show),
}

export default products