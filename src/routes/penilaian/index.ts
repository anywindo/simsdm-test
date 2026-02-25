import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
export const evaluasiDiri = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: evaluasiDiri.url(options),
    method: 'get',
})

evaluasiDiri.definition = {
    methods: ["get","head"],
    url: '/penilaian/evaluasi-diri',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
evaluasiDiri.url = (options?: RouteQueryOptions) => {
    return evaluasiDiri.definition.url + queryParams(options)
}

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
evaluasiDiri.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: evaluasiDiri.url(options),
    method: 'get',
})

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
evaluasiDiri.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: evaluasiDiri.url(options),
    method: 'head',
})

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
const evaluasiDiriForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: evaluasiDiri.url(options),
    method: 'get',
})

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
evaluasiDiriForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: evaluasiDiri.url(options),
    method: 'get',
})

/**
* @see routes/web.php:72
* @route '/penilaian/evaluasi-diri'
*/
evaluasiDiriForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: evaluasiDiri.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

evaluasiDiri.form = evaluasiDiriForm

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
export const peerReview = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: peerReview.url(options),
    method: 'get',
})

peerReview.definition = {
    methods: ["get","head"],
    url: '/penilaian/peer-review',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
peerReview.url = (options?: RouteQueryOptions) => {
    return peerReview.definition.url + queryParams(options)
}

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
peerReview.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: peerReview.url(options),
    method: 'get',
})

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
peerReview.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: peerReview.url(options),
    method: 'head',
})

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
const peerReviewForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peerReview.url(options),
    method: 'get',
})

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
peerReviewForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peerReview.url(options),
    method: 'get',
})

/**
* @see routes/web.php:78
* @route '/penilaian/peer-review'
*/
peerReviewForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: peerReview.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

peerReview.form = peerReviewForm

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
export const buktiKinerja = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buktiKinerja.url(options),
    method: 'get',
})

buktiKinerja.definition = {
    methods: ["get","head"],
    url: '/penilaian/bukti-kinerja',
} satisfies RouteDefinition<["get","head"]>

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
buktiKinerja.url = (options?: RouteQueryOptions) => {
    return buktiKinerja.definition.url + queryParams(options)
}

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
buktiKinerja.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buktiKinerja.url(options),
    method: 'get',
})

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
buktiKinerja.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: buktiKinerja.url(options),
    method: 'head',
})

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
const buktiKinerjaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: buktiKinerja.url(options),
    method: 'get',
})

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
buktiKinerjaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: buktiKinerja.url(options),
    method: 'get',
})

/**
* @see routes/web.php:84
* @route '/penilaian/bukti-kinerja'
*/
buktiKinerjaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: buktiKinerja.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

buktiKinerja.form = buktiKinerjaForm

const penilaian = {
    evaluasiDiri: Object.assign(evaluasiDiri, evaluasiDiri),
    peerReview: Object.assign(peerReview, peerReview),
    buktiKinerja: Object.assign(buktiKinerja, buktiKinerja),
}

export default penilaian