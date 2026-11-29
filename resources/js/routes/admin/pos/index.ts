import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import customers from './customers'
/**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/pos',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\PosController::index
 * @see app/Http/Controllers/Admin/PosController.php:41
 * @route '/admin/pos'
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
/**
* @see \App\Http\Controllers\Admin\PosController::availability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
export const availability = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: availability.url(options),
    method: 'post',
})

availability.definition = {
    methods: ["post"],
    url: '/admin/pos/availability',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PosController::availability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
availability.url = (options?: RouteQueryOptions) => {
    return availability.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PosController::availability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
availability.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: availability.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PosController::availability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
    const availabilityForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: availability.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PosController::availability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
        availabilityForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: availability.url(options),
            method: 'post',
        })
    
    availability.form = availabilityForm
/**
* @see \App\Http\Controllers\Admin\PosController::checkout
 * @see app/Http/Controllers/Admin/PosController.php:188
 * @route '/admin/pos/checkout'
 */
export const checkout = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkout.url(options),
    method: 'post',
})

checkout.definition = {
    methods: ["post"],
    url: '/admin/pos/checkout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PosController::checkout
 * @see app/Http/Controllers/Admin/PosController.php:188
 * @route '/admin/pos/checkout'
 */
checkout.url = (options?: RouteQueryOptions) => {
    return checkout.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PosController::checkout
 * @see app/Http/Controllers/Admin/PosController.php:188
 * @route '/admin/pos/checkout'
 */
checkout.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkout.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PosController::checkout
 * @see app/Http/Controllers/Admin/PosController.php:188
 * @route '/admin/pos/checkout'
 */
    const checkoutForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: checkout.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PosController::checkout
 * @see app/Http/Controllers/Admin/PosController.php:188
 * @route '/admin/pos/checkout'
 */
        checkoutForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: checkout.url(options),
            method: 'post',
        })
    
    checkout.form = checkoutForm
const pos = {
    index: Object.assign(index, index),
availability: Object.assign(availability, availability),
customers: Object.assign(customers, customers),
checkout: Object.assign(checkout, checkout),
}

export default pos