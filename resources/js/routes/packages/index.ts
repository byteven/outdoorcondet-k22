import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
export const show = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/paket/{packageSlug}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
show.url = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{packageSlug}', parsedArgs.packageSlug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
show.get = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
show.head = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
    const showForm = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
        showForm.get = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CatalogDetailController::show
 * @see app/Http/Controllers/CatalogDetailController.php:80
 * @route '/paket/{packageSlug}'
 */
        showForm.head = (args: { packageSlug: string | number } | [packageSlug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
const packages = {
    show: Object.assign(show, show),
}

export default packages