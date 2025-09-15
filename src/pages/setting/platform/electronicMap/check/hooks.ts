import { useSubMenuStore } from '@store/menu'
import throttle from 'lodash/throttle'
import { useEffect, useMemo, useRef, useState } from 'react'

export function useResize(onResize?: () => void) {
  const collapsed = useSubMenuStore((state) => state.collapsed)
  const [width, setWidth] = useState(window.innerWidth)
  const [height, setHeight] = useState(window.innerHeight)
  const init = useRef(false)

  const handleResize = useMemo(() => {
    return throttle(
      () => {
        setWidth(window.innerWidth)
        setHeight(window.innerHeight)
      },
      500,
      { trailing: false },
    )
  }, [])

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [handleResize])

  useEffect(() => {
    if (!init.current) {
      init.current = true
      return
    }
    console.log(collapsed, width, height)
    onResize?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsed, width, height])

  return { width, height }
}
