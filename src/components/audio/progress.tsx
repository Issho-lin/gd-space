import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './progress.module.less'

interface IP {
  audio: HTMLAudioElement
  curTime: number
  duration: number
}

const Progress: React.FC<IP> = ({ audio, curTime, duration }) => {
  const progress = useRef<HTMLDivElement>(null)
  const isPointMove = useRef(false)
  const [percent, setPercent] = useState(0)

  const updatePercent = useCallback((clientX: number) => {
    const { current: el } = progress
    if (!el) {
      return 0
    }
    const { x: pointerStartX } = el.getBoundingClientRect()
    const moveX = clientX - pointerStartX
    const { clientWidth: max } = el
    const pointerX = moveX < 0 ? 0 : moveX > max ? max : moveX
    const per = (pointerX / max) * 100
    return per
  }, [])

  // 指针鼠标按下事件监听
  const onPointerMouseDown = useCallback(
    (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
      e.preventDefault()
      isPointMove.current = true
      if (!progress.current) {
        return
      }
      const per = updatePercent(e.clientX)
      setPercent(per)
      audio.pause()
    },
    [audio, updatePercent],
  )

  const onBarClick = useCallback(
    (e) => {
      const per = updatePercent(e.clientX)
      setPercent(per)
      audio.currentTime = (per / 100) * duration
      audio.play()
    },
    [audio, duration, updatePercent],
  )

  // 鼠标移动事件
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current === false || !progress.current) {
        return
      }
      const per = updatePercent(e.clientX)
      setPercent(per)
      audio.currentTime = (per / 100) * duration
    },
    [audio, duration, updatePercent],
  )

  // 鼠标抬起事件
  const onMouseUp = useCallback(
    (e: MouseEvent) => {
      e.preventDefault()
      if (isPointMove.current) {
        audio.currentTime = (percent / 100) * duration
        audio.play()
      }
      isPointMove.current = false
    },
    [audio, duration, percent],
  )

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  useEffect(() => {
    if (!duration) {
      setPercent(0)
      return
    }
    setPercent((curTime / duration) * 100)
  }, [duration, curTime])

  return (
    <div ref={progress} className={styles.progress} onClick={onBarClick}>
      <div className={styles['progress-inner']} style={{ width: `${percent}%` }} />
      <div
        className={styles['progress-pointer']}
        style={{ left: `${percent}%` }}
        onMouseDown={onPointerMouseDown}
      />
    </div>
  )
}
export default Progress
