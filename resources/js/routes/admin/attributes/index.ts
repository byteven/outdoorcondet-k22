import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/admin/attributes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Admin\AttributeController::index
 * @see app/Http/Controllers/Admin/AttributeController.php:20
 * @route '/admin/attributes'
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
* @see \App\Http\Controllers\Admin\AttributeController::store
 * @see app/Http/Controllers/Admin/AttributeController.php:75
 * @route '/admin/attributes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/admin/attributes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\AttributeController::store
 * @see app/Http/Controllers/Admin/AttributeController.php:75
 * @route '/admin/attributes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AttributeController::store
 * @see app/Http/Controllers/Admin/AttributeController.php:75
 * @route '/admin/attributes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Admin\AttributeController::store
 * @see app/Http/Controllers/Admin/AttributeController.php:75
 * @route '/admin/attributes'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AttributeController::store
 * @see app/Http/Controllers/Admin/AttributeController.php:75
 * @route '/admin/attributes'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Admin\AttributeController::update
 * @see app/Http/Controllers/Admin/AttributeController.php:92
 * @route '/admin/attributes/{attribute}'
 */
export const update = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/admin/attributes/{attribute}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Admin\AttributeController::update
 * @see app/Http/Controllers/Admin/AttributeController.php:92
 * @route '/admin/attributes/{attribute}'
 */
update.url = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { attribute: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { attribute: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    attribute: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        attribute: typeof args.attribute === 'object'
                ? args.attribute.id
                : args.attribute,
                }

    return update.definition.url
            .replace('{attribute}', parsedArgs.attribute.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AttributeController::update
 * @see app/Http/Controllers/Admin/AttributeController.php:92
 * @route '/admin/attributes/{attribute}'
 */
update.put = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Admin\AttributeController::update
 * @see app/Http/Controllers/Admin/AttributeController.php:92
 * @route '/admin/attributes/{attribute}'
 */
    const updateForm = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AttributeController::update
 * @see app/Http/Controllers/Admin/AttributeController.php:92
 * @route '/admin/attributes/{attribute}'
 */
        updateForm.put = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Admin\AttributeController::destroy
 * @see app/Http/Controllers/Admin/AttributeController.php:109
 * @route '/admin/attributes/{attribute}'
 */
export const destroy = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/admin/attributes/{attribute}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Admin\AttributeController::destroy
 * @see app/Http/Controllers/Admin/AttributeController.php:109
 * @route '/admin/attributes/{attribute}'
 */
destroy.url = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { attribute: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { attribute: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    attribute: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        attribute: typeof args.attribute === 'object'
                ? args.attribute.id
                : args.attribute,
                }

    return destroy.definition.url
            .replace('{attribute}', parsedArgs.attribute.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\AttributeController::destroy
 * @see app/Http/Controllers/Admin/AttributeController.php:109
 * @route '/admin/attributes/{attribute}'
 */
destroy.delete = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Admin\AttributeController::destroy
 * @see app/Http/Controllers/Admin/AttributeController.php:109
 * @route '/admin/attributes/{attribute}'
 */
    const destroyForm = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Admin\AttributeController::destroy
 * @see app/Http/Controllers/Admin/AttributeController.php:109
 * @route '/admin/attributes/{attribute}'
 */
        destroyForm.delete = (args: { attribute: number | { id: number } } | [attribute: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const attributes = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default attributes