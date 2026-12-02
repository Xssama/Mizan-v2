import {state} from '../state.js'
const cache_storage_key = 'mizan_cache' 
export function saveCache()
{
    const cache_obj = {
        createdAt_tstamp: new Date().getTime(),
        products : state.products
    }
    localStorage.setItem(cache_storage_key, JSON.stringify(cache_obj))
}

export function getProductsCacheData()
{
    const data = JSON.parse(localStorage.getItem(cache_storage_key)) || null

    return data
}