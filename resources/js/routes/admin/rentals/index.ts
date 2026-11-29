import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/rentals',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RentalController::index
 * @see app/Http/Controllers/Admin/RentalController.php:35
 * @route '/admin/rentals'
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
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
 */
export const show = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/admin/rentals/{rental}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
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
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
 */
show.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
 */
show.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
 */
    const showForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
 */
        showForm.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RentalController::show
 * @see app/Http/Controllers/Admin/RentalController.php:140
 * @route '/admin/rentals/{rental}'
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
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
 */
export const paymentProof = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentProof.url(args, options),
    method: 'get',
})

paymentProof.definition = {
    methods: ["get","head"],
    url: '/admin/rentals/{rental}/payment-proof',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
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
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
 */
paymentProof.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentProof.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
 */
paymentProof.head = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: paymentProof.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
 */
    const paymentProofForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: paymentProof.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
 */
        paymentProofForm.get = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentProof.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\RentalController::paymentProof
 * @see app/Http/Controllers/Admin/RentalController.php:237
 * @route '/admin/rentals/{rental}/payment-proof'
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
/**
* @see \App\Http\Controllers\Admin\RentalController::confirmPayment
 * @see app/Http/Controllers/Admin/RentalController.php:257
 * @route '/admin/rentals/{rental}/confirm-payment'
 */
export const confirmPayment = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmPayment.url(args, options),
    method: 'post',
})

confirmPayment.definition = {
    methods: ["post"],
    url: '/admin/rentals/{rental}/confirm-payment',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::confirmPayment
 * @see app/Http/Controllers/Admin/RentalController.php:257
 * @route '/admin/rentals/{rental}/confirm-payment'
 */
confirmPayment.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return confirmPayment.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalController::confirmPayment
 * @see app/Http/Controllers/Admin/RentalController.php:257
 * @route '/admin/rentals/{rental}/confirm-payment'
 */
confirmPayment.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::confirmPayment
 * @see app/Http/Controllers/Admin/RentalController.php:257
 * @route '/admin/rentals/{rental}/confirm-payment'
 */
    const confirmPaymentForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: confirmPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::confirmPayment
 * @see app/Http/Controllers/Admin/RentalController.php:257
 * @route '/admin/rentals/{rental}/confirm-payment'
 */
        confirmPaymentForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: confirmPayment.url(args, options),
            method: 'post',
        })
    
    confirmPayment.form = confirmPaymentForm
/**
* @see \App\Http\Controllers\Admin\RentalController::rejectPayment
 * @see app/Http/Controllers/Admin/RentalController.php:276
 * @route '/admin/rentals/{rental}/reject-payment'
 */
export const rejectPayment = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectPayment.url(args, options),
    method: 'post',
})

rejectPayment.definition = {
    methods: ["post"],
    url: '/admin/rentals/{rental}/reject-payment',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::rejectPayment
 * @see app/Http/Controllers/Admin/RentalController.php:276
 * @route '/admin/rentals/{rental}/reject-payment'
 */
rejectPayment.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return rejectPayment.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalController::rejectPayment
 * @see app/Http/Controllers/Admin/RentalController.php:276
 * @route '/admin/rentals/{rental}/reject-payment'
 */
rejectPayment.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rejectPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::rejectPayment
 * @see app/Http/Controllers/Admin/RentalController.php:276
 * @route '/admin/rentals/{rental}/reject-payment'
 */
    const rejectPaymentForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rejectPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::rejectPayment
 * @see app/Http/Controllers/Admin/RentalController.php:276
 * @route '/admin/rentals/{rental}/reject-payment'
 */
        rejectPaymentForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rejectPayment.url(args, options),
            method: 'post',
        })
    
    rejectPayment.form = rejectPaymentForm
/**
* @see \App\Http\Controllers\Admin\RentalController::confirmReturn
 * @see app/Http/Controllers/Admin/RentalController.php:300
 * @route '/admin/rentals/{rental}/confirm-return'
 */
export const confirmReturn = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmReturn.url(args, options),
    method: 'post',
})

confirmReturn.definition = {
    methods: ["post"],
    url: '/admin/rentals/{rental}/confirm-return',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::confirmReturn
 * @see app/Http/Controllers/Admin/RentalController.php:300
 * @route '/admin/rentals/{rental}/confirm-return'
 */
confirmReturn.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return confirmReturn.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalController::confirmReturn
 * @see app/Http/Controllers/Admin/RentalController.php:300
 * @route '/admin/rentals/{rental}/confirm-return'
 */
confirmReturn.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: confirmReturn.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::confirmReturn
 * @see app/Http/Controllers/Admin/RentalController.php:300
 * @route '/admin/rentals/{rental}/confirm-return'
 */
    const confirmReturnForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: confirmReturn.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::confirmReturn
 * @see app/Http/Controllers/Admin/RentalController.php:300
 * @route '/admin/rentals/{rental}/confirm-return'
 */
        confirmReturnForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: confirmReturn.url(args, options),
            method: 'post',
        })
    
    confirmReturn.form = confirmReturnForm
/**
* @see \App\Http\Controllers\Admin\RentalController::cancel
 * @see app/Http/Controllers/Admin/RentalController.php:331
 * @route '/admin/rentals/{rental}/cancel'
 */
export const cancel = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/admin/rentals/{rental}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\RentalController::cancel
 * @see app/Http/Controllers/Admin/RentalController.php:331
 * @route '/admin/rentals/{rental}/cancel'
 */
cancel.url = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions) => {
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

    return cancel.definition.url
            .replace('{rental}', parsedArgs.rental.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\RentalController::cancel
 * @see app/Http/Controllers/Admin/RentalController.php:331
 * @route '/admin/rentals/{rental}/cancel'
 */
cancel.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\RentalController::cancel
 * @see app/Http/Controllers/Admin/RentalController.php:331
 * @route '/admin/rentals/{rental}/cancel'
 */
    const cancelForm = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\RentalController::cancel
 * @see app/Http/Controllers/Admin/RentalController.php:331
 * @route '/admin/rentals/{rental}/cancel'
 */
        cancelForm.post = (args: { rental: string | { rental_code: string } } | [rental: string | { rental_code: string } ] | string | { rental_code: string }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, options),
            method: 'post',
        })
    
    cancel.form = cancelForm
const rentals = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
paymentProof: Object.assign(paymentProof, paymentProof),
confirmPayment: Object.assign(confirmPayment, confirmPayment),
rejectPayment: Object.assign(rejectPayment, rejectPayment),
confirmReturn: Object.assign(confirmReturn, confirmReturn),
cancel: Object.assign(cancel, cancel),
}

export default rentals