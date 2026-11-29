import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/checkout',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Customer\CheckoutController::index
 * @see app/Http/Controllers/Customer/CheckoutController.php:31
 * @route '/checkout'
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
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:81
 * @route '/checkout'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/checkout',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:81
 * @route '/checkout'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:81
 * @route '/checkout'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:81
 * @route '/checkout'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:81
 * @route '/checkout'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
export const show = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/checkout/{rental}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
show.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { rental: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'rental_code' in args) {
            args = { rental: args.rental_code }
        }
    
    if (Array.isArray(args)) {
        args = {
                    rental: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        rental: typeof args.rental === 'object'
                ? args.rental.rental_code
                : args.rental,
                }

    return show.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
show.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
show.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
    const showForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
        showForm.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Customer\CheckoutController::show
 * @see app/Http/Controllers/Customer/CheckoutController.php:101
 * @route '/checkout/{rental}'
 */
        showForm.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Customer\CheckoutController::storePayment
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
export const storePayment = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePayment.url(args, options),
    method: 'post',
})

storePayment.definition = {
    methods: ["post"],
    url: '/checkout/{rental}/payment',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::storePayment
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
storePayment.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { rental: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'rental_code' in args) {
            args = { rental: args.rental_code }
        }
    
    if (Array.isArray(args)) {
        args = {
                    rental: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        rental: typeof args.rental === 'object'
                ? args.rental.rental_code
                : args.rental,
                }

    return storePayment.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::storePayment
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
storePayment.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::storePayment
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
    const storePaymentForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storePayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::storePayment
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
        storePaymentForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storePayment.url(args, options),
            method: 'post',
        })
    
    storePayment.form = storePaymentForm
/**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
export const paymentProof = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentProof.url(args, options),
    method: 'get',
})

paymentProof.definition = {
    methods: ["get","head"],
    url: '/checkout/{rental}/payment-proof',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
paymentProof.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { rental: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'rental_code' in args) {
            args = { rental: args.rental_code }
        }
    
    if (Array.isArray(args)) {
        args = {
                    rental: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        rental: typeof args.rental === 'object'
                ? args.rental.rental_code
                : args.rental,
                }

    return paymentProof.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
paymentProof.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentProof.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
paymentProof.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: paymentProof.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
    const paymentProofForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: paymentProof.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
        paymentProofForm.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentProof.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Customer\CheckoutController::paymentProof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
        paymentProofForm.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentProof.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    paymentProof.form = paymentProofForm
const CheckoutController = { index, store, show, storePayment, paymentProof }

export default CheckoutController