import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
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
* @see \App\Http\Controllers\Admin\PosController::checkAvailability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
export const checkAvailability = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkAvailability.url(options),
    method: 'post',
})

checkAvailability.definition = {
    methods: ["post"],
    url: '/admin/pos/availability',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PosController::checkAvailability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
checkAvailability.url = (options?: RouteQueryOptions) => {
    return checkAvailability.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PosController::checkAvailability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
checkAvailability.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: checkAvailability.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PosController::checkAvailability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
    const checkAvailabilityForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: checkAvailability.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PosController::checkAvailability
 * @see app/Http/Controllers/Admin/PosController.php:109
 * @route '/admin/pos/availability'
 */
        checkAvailabilityForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: checkAvailability.url(options),
            method: 'post',
        })
    
    checkAvailability.form = checkAvailabilityForm
/**
* @see \App\Http\Controllers\Admin\PosController::storeCustomer
 * @see app/Http/Controllers/Admin/PosController.php:146
 * @route '/admin/pos/customers'
 */
export const storeCustomer = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCustomer.url(options),
    method: 'post',
})

storeCustomer.definition = {
    methods: ["post"],
    url: '/admin/pos/customers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\PosController::storeCustomer
 * @see app/Http/Controllers/Admin/PosController.php:146
 * @route '/admin/pos/customers'
 */
storeCustomer.url = (options?: RouteQueryOptions) => {
    return storeCustomer.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\PosController::storeCustomer
 * @see app/Http/Controllers/Admin/PosController.php:146
 * @route '/admin/pos/customers'
 */
storeCustomer.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCustomer.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\PosController::storeCustomer
 * @see app/Http/Controllers/Admin/PosController.php:146
 * @route '/admin/pos/customers'
 */
    const storeCustomerForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCustomer.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\PosController::storeCustomer
 * @see app/Http/Controllers/Admin/PosController.php:146
 * @route '/admin/pos/customers'
 */
        storeCustomerForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCustomer.url(options),
            method: 'post',
        })
    
    storeCustomer.form = storeCustomerForm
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
const PosController = { index, checkAvailability, storeCustomer, checkout }

export default PosController