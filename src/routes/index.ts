import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../wayfinder'
/**
* @see routes/web.php:27
* @route '/login'
*/
export const login = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

login.definition = {
    methods: ["get","head"],
    url: '/login',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:27
* @route '/login'
*/
login.url = (options?: RouteQueryOptions) => {
    return login.definition.url + queryParams(options)
}

/**
* @see routes/web.php:27
* @route '/login'
*/
login.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: login.url(options),
    method: 'get',
})

/**
* @see routes/web.php:27
* @route '/login'
*/
login.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: login.url(options),
    method: 'head',
})

/**
* @see routes/web.php:27
* @route '/login'
*/
const loginForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see routes/web.php:27
* @route '/login'
*/
loginForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url(options),
    method: 'get',
})

/**
* @see routes/web.php:27
* @route '/login'
*/
loginForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: login.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

login.form = loginForm

/**
* @see routes/web.php:32
* @route '/'
*/
export const home = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

home.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:32
* @route '/'
*/
home.url = (options?: RouteQueryOptions) => {
    return home.definition.url + queryParams(options)
}

/**
* @see routes/web.php:32
* @route '/'
*/
home.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:32
* @route '/'
*/
home.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: home.url(options),
    method: 'head',
})

/**
* @see routes/web.php:32
* @route '/'
*/
const homeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:32
* @route '/'
*/
homeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url(options),
    method: 'get',
})

/**
* @see routes/web.php:32
* @route '/'
*/
homeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: home.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

home.form = homeForm

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
export const dashboard = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

dashboard.definition = {
    methods: ["get","head"],
    url: '/dashboard',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
dashboard.url = (options?: RouteQueryOptions) => {
    return dashboard.definition.url + queryParams(options)
}

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
dashboard.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dashboard.url(options),
    method: 'get',
})

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
dashboard.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dashboard.url(options),
    method: 'head',
})

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
const dashboardForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
dashboardForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url(options),
    method: 'get',
})

/**
* @see routes/web.php:38
* @route '/dashboard'
*/
dashboardForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dashboard.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dashboard.form = dashboardForm

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
export const dataPegawai = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataPegawai.url(options),
    method: 'get',
})

dataPegawai.definition = {
    methods: ["get","head"],
    url: '/data-pegawai',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
dataPegawai.url = (options?: RouteQueryOptions) => {
    return dataPegawai.definition.url + queryParams(options)
}

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
dataPegawai.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: dataPegawai.url(options),
    method: 'get',
})

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
dataPegawai.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: dataPegawai.url(options),
    method: 'head',
})

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
const dataPegawaiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataPegawai.url(options),
    method: 'get',
})

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
dataPegawaiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataPegawai.url(options),
    method: 'get',
})

/**
* @see routes/web.php:44
* @route '/data-pegawai'
*/
dataPegawaiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: dataPegawai.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

dataPegawai.form = dataPegawaiForm

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
export const pengembangan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengembangan.url(options),
    method: 'get',
})

pengembangan.definition = {
    methods: ["get","head"],
    url: '/pengembangan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
pengembangan.url = (options?: RouteQueryOptions) => {
    return pengembangan.definition.url + queryParams(options)
}

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
pengembangan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengembangan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
pengembangan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengembangan.url(options),
    method: 'head',
})

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
const pengembanganForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembangan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
pengembanganForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembangan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:90
* @route '/pengembangan'
*/
pengembanganForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengembangan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pengembangan.form = pengembanganForm

/**
* @see routes/web.php:96
* @route '/settings'
*/
export const settings = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})

settings.definition = {
    methods: ["get","head"],
    url: '/settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:96
* @route '/settings'
*/
settings.url = (options?: RouteQueryOptions) => {
    return settings.definition.url + queryParams(options)
}

/**
* @see routes/web.php:96
* @route '/settings'
*/
settings.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: settings.url(options),
    method: 'get',
})

/**
* @see routes/web.php:96
* @route '/settings'
*/
settings.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: settings.url(options),
    method: 'head',
})

/**
* @see routes/web.php:96
* @route '/settings'
*/
const settingsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: settings.url(options),
    method: 'get',
})

/**
* @see routes/web.php:96
* @route '/settings'
*/
settingsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: settings.url(options),
    method: 'get',
})

/**
* @see routes/web.php:96
* @route '/settings'
*/
settingsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: settings.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

settings.form = settingsForm
