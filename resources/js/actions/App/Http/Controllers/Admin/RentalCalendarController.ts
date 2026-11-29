import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/calendar',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RentalCalendarController::index
 * @see app/Http/Controllers/Admin/RentalCalendarController.php:23
 * @route '/admin/calendar'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
const RentalCalendarController = { index }

export default RentalCalendarController