import { useCallback } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { loadUses, portalUrl, reportUse } from '../portal'

const USES_KEY = ['portal', 'uses']
const once = { retry: false, staleTime: Infinity, refetchOnReconnect: false }

export function useUses(): number | undefined {
  const { data: uses } = useQuery({
    queryKey: USES_KEY,
    queryFn: loadUses,
    enabled: Boolean(portalUrl()),
    ...once,
  })
  return uses
}

// Suma un uso y actualiza el numero que se ve. Si falla, ese uso se pierde.
export function useReportUse(): () => void {
  const queryClient = useQueryClient()
  return useCallback(() => {
    if (!portalUrl()) return
    reportUse().then(
      (total) => queryClient.setQueryData(USES_KEY, total),
      () => {},
    )
  }, [queryClient])
}
