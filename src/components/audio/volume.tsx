import { Icon } from '@/components'
import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './volume.module.less'

interface IP {
  onVolume?: (v: number) => void
}

const Volume: React.FC<IP> = ({ onVolume }) => {
  const ref = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)

  const [volume, setVolume] = useState(0.5)
  const [preVolume, setPreVolume] = useState(0)

  const updatePercent = useCallback((clientX: number) => {
    const { current: el } = ref
    if (!el) {
      return 0
    }
    const { x: pointerStartX } = el.getBoundingClientRect()
    const moveX = clientX - pointerStartX
    const { clientWidth: max } = el
    const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
    const per = (pointerX / max) * 100
    setVolume(per / 100)
  }, [])

  // 指针鼠标按下事件监听
  const onPointerMouseDown = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      e.preventDefault()
      isPointMove.current = true
      updatePercent(e.clientX)
    },
    [updatePercent],
  )

  // 鼠标移动事件
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current === false) {
        return
      }
      updatePercent(e.clientX)
    },
    [updatePercent],
  )

  // 鼠标抬起事件
  const onMouseUp = useCallback((e: MouseEvent) => {
    e.preventDefault()
    isPointMove.current = false
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  const onMute = useCallback(() => {
    const pre = volume
    setVolume((v) => {
      return v > 0 ? 0 : preVolume
    })
    setPreVolume(pre)
  }, [preVolume, volume])

  useEffect(() => {
    onVolume?.(volume)
  }, [onVolume, volume])

  return (
    <div className={styles.volume}>
      <Icon name={volume === 0 ? 'mute2' : 'volume2'} color="#404040" size={24} onClick={onMute} />
      <div ref={ref} className={styles['volume-bar']}>
        <div className={styles['volume-bar-inner']} style={{ width: `${volume * 100}%` }} />
        <div
          className={styles['volume-bar-pointer']}
          style={{ left: `${volume * 100}%` }}
          onMouseDown={onPointerMouseDown}
        />
      </div>
    </div>
  )
}
export default Volume
