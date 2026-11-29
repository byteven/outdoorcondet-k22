import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
export const store = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/checkout/{rental}/payment',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
store.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
store.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
    const storeForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::store
 * @see app/Http/Controllers/Customer/CheckoutController.php:119
 * @route '/checkout/{rental}/payment'
 */
        storeForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
export const proof = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: proof.url(args, options),
    method: 'get',
})

proof.definition = {
    methods: ["get","head"],
    url: '/checkout/{rental}/payment-proof',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
proof.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return proof.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
proof.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: proof.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
proof.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: proof.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
    const proofForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: proof.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
        proofForm.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: proof.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Customer\CheckoutController::proof
 * @see app/Http/Controllers/Customer/CheckoutController.php:143
 * @route '/checkout/{rental}/payment-proof'
 */
        proofForm.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: proof.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    proof.form = proofForm
const payment = {
    store: Object.assign(store, store),
proof: Object.assign(proof, proof),
}

export default payment