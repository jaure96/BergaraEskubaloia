import { useState, useEffect } from 'react'
import { client } from '@/lib/sanity'

export function useSanity<T>(query: string) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!query) {
      setLoading(false)
      return
    }
    setLoading(true)
    client
      .fetch<T[]>(query)
      .then((result) => setData(result))
      .catch((err: unknown) => setError(err instanceof Error ? err : new Error(String(err))))
      .finally(() => setLoading(false))
  }, [query])

  return { data, loading, error }
}
