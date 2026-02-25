import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
export const kiosk = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kiosk.url(options),
    method: 'get',
})

kiosk.definition = {
    methods: ["get","head"],
    url: '/presensi/kiosk',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
kiosk.url = (options?: RouteQueryOptions) => {
    return kiosk.definition.url + queryParams(options)
}

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
kiosk.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: kiosk.url(options),
    method: 'get',
})

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
kiosk.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: kiosk.url(options),
    method: 'head',
})

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
const kioskForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kiosk.url(options),
    method: 'get',
})

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
kioskForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kiosk.url(options),
    method: 'get',
})

/**
* @see routes/web.php:50
* @route '/presensi/kiosk'
*/
kioskForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: kiosk.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

kiosk.form = kioskForm

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
export const pengajuan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengajuan.url(options),
    method: 'get',
})

pengajuan.definition = {
    methods: ["get","head"],
    url: '/presensi/pengajuan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
pengajuan.url = (options?: RouteQueryOptions) => {
    return pengajuan.definition.url + queryParams(options)
}

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
pengajuan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pengajuan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
pengajuan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pengajuan.url(options),
    method: 'head',
})

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
const pengajuanForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengajuan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
pengajuanForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengajuan.url(options),
    method: 'get',
})

/**
* @see routes/web.php:54
* @route '/presensi/pengajuan'
*/
pengajuanForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: pengajuan.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

pengajuan.form = pengajuanForm

const presensi = {
    kiosk: Object.assign(kiosk, kiosk),
    pengajuan: Object.assign(pengajuan, pengajuan),
}

export default presensi