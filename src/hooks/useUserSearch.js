import { useState, useEffect, useMemo } from 'react'
import http from '../lib/http'

export function useUserSearch(debouncedFilters) {
  const [loading, setLoading] = useState(false)
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [loadError, setLoadError] = useState(null)
  const [cache, setCache] = useState(new Map())
  const [pendingRequests, setPendingRequests] = useState(new Map())

  const cacheKey = useMemo(() => {
    return `${debouncedFilters.query || ''}_${debouncedFilters.page}_${debouncedFilters.pageSize}`
  }, [debouncedFilters])

  const sleep = (ms) => new Promise(r => setTimeout(r, ms))

  async function fetchUsers({ q, page, pageSize }, signal) {
    const jitter = 200 + Math.random() * 1200
    const penalty = /a|e|i|o|u/i.test(q || '') ? 1000 : 0
    await sleep(jitter + penalty)

    const skip = Math.max(0, (page - 1) * pageSize)
    const params = new URLSearchParams({ 
      limit: String(pageSize), 
      skip: String(skip),
      select: 'id,firstName,lastName,image'
    })
    const base = '/users'
    const url = q && q.trim() !== ''
      ? `${base}/search?${params.toString()}&q=${encodeURIComponent(q)}`
      : `${base}?${params.toString()}`
    const res = await http.get(url, { signal })
    const data = res.data
    const list = (data.users || []).map(u => ({
      id: u.id,
      name: `${u.firstName} ${u.lastName}`,
      avatar: u.image,
    }))
    return { items: list, total: data.total ?? list.length }
  }

  async function runSearch(signal) {
    setLoadError(null)
    
    const cachedResult = cache.get(cacheKey)
    
    if (cachedResult) {
      setItems(cachedResult.items)
      setTotal(cachedResult.total)
      setLoading(false)
      return
    }

    const existingRequest = pendingRequests.get(cacheKey)
    if (existingRequest) {
      try {
        const result = await existingRequest
        if (!signal?.aborted) {
          setItems(result.items)
          setTotal(result.total)
          setLoading(false)
        }
      } catch (e) {
        if (!signal?.aborted) {
          setLoadError(e?.message || String(e))
          setItems([])
          setTotal(0)
          setLoading(false)
        }
      }
      return
    }

    setLoading(true)
    
    const requestPromise = fetchUsers({
      q: debouncedFilters.query,
      page: debouncedFilters.page,
      pageSize: debouncedFilters.pageSize,
    }, signal)
    
    setPendingRequests(prev => new Map(prev).set(cacheKey, requestPromise))
    
    try {
      const res = await requestPromise
      if (!signal?.aborted) {
        const result = { items: res.items, total: res.total }
        setItems(result.items)
        setTotal(result.total)
        setCache(prev => new Map(prev).set(cacheKey, result))
      }
    } catch (e) {
      if (!signal?.aborted) {
        setLoadError(e?.message || String(e))
        setItems([])
        setTotal(0)
      }
    } finally {
      setPendingRequests(prev => {
        const newMap = new Map(prev)
        newMap.delete(cacheKey)
        return newMap
      })
      if (!signal?.aborted) {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    runSearch(controller.signal)
    return () => controller.abort()
  }, [debouncedFilters])

  return {
    loading,
    items,
    total,
    loadError
  }
}