import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/maintenances',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\MaintenanceController::index
 * @see app/Http/Controllers/Admin/MaintenanceController.php:19
 * @route '/admin/maintenances'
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
* @see \App\Http\Controllers\Admin\MaintenanceController::store
 * @see app/Http/Controllers/Admin/MaintenanceController.php:165
 * @route '/admin/maintenances'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/maintenances',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::store
 * @see app/Http/Controllers/Admin/MaintenanceController.php:165
 * @route '/admin/maintenances'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::store
 * @see app/Http/Controllers/Admin/MaintenanceController.php:165
 * @route '/admin/maintenances'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\MaintenanceController::store
 * @see app/Http/Controllers/Admin/MaintenanceController.php:165
 * @route '/admin/maintenances'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MaintenanceController::store
 * @see app/Http/Controllers/Admin/MaintenanceController.php:165
 * @route '/admin/maintenances'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\MaintenanceController::markReady
 * @see app/Http/Controllers/Admin/MaintenanceController.php:145
 * @route '/admin/maintenances/{maintenance}/mark-ready'
 */
export const markReady = (args: { maintenance: number | { id: number } } | [maintenance: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markReady.url(args, options),
    method: 'post',
})

markReady.definition = {
    methods: ["post"],
    url: '/admin/maintenances/{maintenance}/mark-ready',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::markReady
 * @see app/Http/Controllers/Admin/MaintenanceController.php:145
 * @route '/admin/maintenances/{maintenance}/mark-ready'
 */
markReady.url = (args: { maintenance: number | { id: number } } | [maintenance: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { maintenance: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { maintenance: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    maintenance: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        maintenance: typeof args.maintenance === 'object'
                ? args.maintenance.id
                : args.maintenance,
                }

    return markReady.definition.url
            .replace('{maintenance}', parsedArgs.maintenance.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\MaintenanceController::markReady
 * @see app/Http/Controllers/Admin/MaintenanceController.php:145
 * @route '/admin/maintenances/{maintenance}/mark-ready'
 */
markReady.post = (args: { maintenance: number | { id: number } } | [maintenance: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: markReady.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\MaintenanceController::markReady
 * @see app/Http/Controllers/Admin/MaintenanceController.php:145
 * @route '/admin/maintenances/{maintenance}/mark-ready'
 */
    const markReadyForm = (args: { maintenance: number | { id: number } } | [maintenance: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: markReady.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\MaintenanceController::markReady
 * @see app/Http/Controllers/Admin/MaintenanceController.php:145
 * @route '/admin/maintenances/{maintenance}/mark-ready'
 */
        markReadyForm.post = (args: { maintenance: number | { id: number } } | [maintenance: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: markReady.url(args, options),
            method: 'post',
        })
    
    markReady.form = markReadyForm
const maintenances = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
markReady: Object.assign(markReady, markReady),
}

export default maintenances