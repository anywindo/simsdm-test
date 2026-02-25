import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
export const entry = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: entry.url(options),
    method: 'get',
})

entry.definition = {
    methods: ["get","head"],
    url: '/jurnal/entry',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
entry.url = (options?: RouteQueryOptions) => {
    return entry.definition.url + queryParams(options)
}

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
entry.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: entry.url(options),
    method: 'get',
})

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
entry.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: entry.url(options),
    method: 'head',
})

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
const entryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: entry.url(options),
    method: 'get',
})

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
entryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: entry.url(options),
    method: 'get',
})

/**
* @see routes/web.php:60
* @route '/jurnal/entry'
*/
entryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: entry.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

entry.form = entryForm

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
export const validasi = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: validasi.url(options),
    method: 'get',
})

validasi.definition = {
    methods: ["get","head"],
    url: '/jurnal/validasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
validasi.url = (options?: RouteQueryOptions) => {
    return validasi.definition.url + queryParams(options)
}

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
validasi.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: validasi.url(options),
    method: 'get',
})

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
validasi.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: validasi.url(options),
    method: 'head',
})

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
const validasiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: validasi.url(options),
    method: 'get',
})

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
validasiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: validasi.url(options),
    method: 'get',
})

/**
* @see routes/web.php:66
* @route '/jurnal/validasi'
*/
validasiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: validasi.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

validasi.form = validasiForm

const jurnal = {
    entry: Object.assign(entry, entry),
    validasi: Object.assign(validasi, validasi),
}

export default jurnal