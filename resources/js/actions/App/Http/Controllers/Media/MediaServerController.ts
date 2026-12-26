import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Media\MediaServerController::upload
 * @see app/Http/Controllers/Media/MediaServerController.php:39
 * @route '/_media/upload'
 */
export const upload = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

upload.definition = {
    methods: ["post"],
    url: '/_media/upload',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Media\MediaServerController::upload
 * @see app/Http/Controllers/Media/MediaServerController.php:39
 * @route '/_media/upload'
 */
upload.url = (options?: RouteQueryOptions) => {
    return upload.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Media\MediaServerController::upload
 * @see app/Http/Controllers/Media/MediaServerController.php:39
 * @route '/_media/upload'
 */
upload.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: upload.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Media\MediaServerController::upload
 * @see app/Http/Controllers/Media/MediaServerController.php:39
 * @route '/_media/upload'
 */
    const uploadForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: upload.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Media\MediaServerController::upload
 * @see app/Http/Controllers/Media/MediaServerController.php:39
 * @route '/_media/upload'
 */
        uploadForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: upload.url(options),
            method: 'post',
        })
    
    upload.form = uploadForm
/**
* @see \App\Http\Controllers\Media\MediaServerController::deleteMethod
 * @see app/Http/Controllers/Media/MediaServerController.php:53
 * @route '/_media/delete'
 */
export const deleteMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

deleteMethod.definition = {
    methods: ["post"],
    url: '/_media/delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Media\MediaServerController::deleteMethod
 * @see app/Http/Controllers/Media/MediaServerController.php:53
 * @route '/_media/delete'
 */
deleteMethod.url = (options?: RouteQueryOptions) => {
    return deleteMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Media\MediaServerController::deleteMethod
 * @see app/Http/Controllers/Media/MediaServerController.php:53
 * @route '/_media/delete'
 */
deleteMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: deleteMethod.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Media\MediaServerController::deleteMethod
 * @see app/Http/Controllers/Media/MediaServerController.php:53
 * @route '/_media/delete'
 */
    const deleteMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: deleteMethod.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Media\MediaServerController::deleteMethod
 * @see app/Http/Controllers/Media/MediaServerController.php:53
 * @route '/_media/delete'
 */
        deleteMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: deleteMethod.url(options),
            method: 'post',
        })
    
    deleteMethod.form = deleteMethodForm
/**
* @see \App\Http\Controllers\Media\MediaServerController::uploadPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:66
 * @route '/files'
 */
export const uploadPrivate = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadPrivate.url(options),
    method: 'post',
})

uploadPrivate.definition = {
    methods: ["post"],
    url: '/files',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Media\MediaServerController::uploadPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:66
 * @route '/files'
 */
uploadPrivate.url = (options?: RouteQueryOptions) => {
    return uploadPrivate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Media\MediaServerController::uploadPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:66
 * @route '/files'
 */
uploadPrivate.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: uploadPrivate.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Media\MediaServerController::uploadPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:66
 * @route '/files'
 */
    const uploadPrivateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: uploadPrivate.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Media\MediaServerController::uploadPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:66
 * @route '/files'
 */
        uploadPrivateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: uploadPrivate.url(options),
            method: 'post',
        })
    
    uploadPrivate.form = uploadPrivateForm
/**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
export const showPrivate = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showPrivate.url(args, options),
    method: 'get',
})

showPrivate.definition = {
    methods: ["get","head"],
    url: '/files/{path}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
showPrivate.url = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { path: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    path: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        path: args.path,
                }

    return showPrivate.definition.url
            .replace('{path}', parsedArgs.path.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
showPrivate.get = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showPrivate.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
showPrivate.head = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showPrivate.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
    const showPrivateForm = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showPrivate.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
        showPrivateForm.get = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showPrivate.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Media\MediaServerController::showPrivate
 * @see app/Http/Controllers/Media/MediaServerController.php:95
 * @route '/files/{path}'
 */
        showPrivateForm.head = (args: { path: string | number } | [path: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showPrivate.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showPrivate.form = showPrivateForm
const MediaServerController = { upload, deleteMethod, uploadPrivate, showPrivate, delete: deleteMethod }

export default MediaServerController