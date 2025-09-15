/*
 * @Author: linqibin
 * @Date: 2024-06-04 16:54:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-12 11:15:15
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import btn from '@/assets/img/community/tripod_btn.png'
import Icon from '../icon'
import styles from './tripod.module.less'
import Dragm from '../dragm'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import cx from 'classnames'
import { useTranslation } from 'react-i18next'
interface IProps {
  visible?: boolean
  onMouseDown?: (dir: string) => void
  onMouseUp?: (dir: string) => void
  loading?: boolean
}
const Tripod: React.FC<IProps> = ({ visible = true, onMouseDown, onMouseUp, loading }) => {
  const { t } = useTranslation('components')
  const [show, setShow] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)
  const modalDom = useRef<HTMLDivElement>(null)
  const updateTransform = (ts: string) => {
    console.log(ts)
    if (!modalDom.current) return
    modalDom.current.style.transform = ts
  }
  const [left, setLeft] = useState('0px')
  const [top, setTop] = useState('0px')
  const onShow = () => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    console.log(rect)
    setLeft(rect.left - 102 + 'px')
    setTop(rect.top - 210 + 'px')
    setShow((pre) => !pre)
  }
  useEffect(() => {
    console.log(visible)
    if (!visible) {
      setShow(false)
    }
  }, [visible])
  return (
    <>
      {visible &&
        show &&
        createPortal(
          <div
            className={styles.tripod_box}
            ref={modalDom}
            style={{
              left,
              top,
            }}
          >
            <Dragm updateTransform={updateTransform}>
              <div className={styles.tripod_box_header}>
                <span>{t('$云台控制$')}</span>
                <Icon name="close" onClick={() => setShow(false)} />
              </div>
            </Dragm>
            <div className={styles.tripod_box_body}>
              <div className={styles.tripod_controller}>
                <div className={styles.button_group}>
                  <a
                    className={cx(styles.top, {
                      [styles.disabled]: loading,
                    })}
                    onMouseDown={() => onMouseDown?.('UP')}
                    onMouseUp={() => onMouseUp?.('UP')}
                  >
                    <span className={styles.tripod_btn}>
                      <img src={btn} alt="" />
                    </span>
                  </a>
                  <a
                    className={cx(styles.right, {
                      [styles.disabled]: loading,
                    })}
                    onMouseDown={() => onMouseDown?.('RIGHT')}
                    onMouseUp={() => onMouseUp?.('RIGHT')}
                  >
                    <span className={styles.tripod_btn}>
                      <img src={btn} alt="" />
                    </span>
                  </a>
                  <a
                    className={cx(styles.left, {
                      [styles.disabled]: loading,
                    })}
                    onMouseDown={() => onMouseDown?.('LEFT')}
                    onMouseUp={() => onMouseUp?.('LEFT')}
                  >
                    <span className={styles.tripod_btn}>
                      <img src={btn} alt="" />
                    </span>
                  </a>
                  <a
                    className={cx(styles.bottom, {
                      [styles.disabled]: loading,
                    })}
                    onMouseDown={() => onMouseDown?.('DOWN')}
                    onMouseUp={() => onMouseUp?.('DOWN')}
                  >
                    <span className={styles.tripod_btn}>
                      <img src={btn} alt="" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
      <span ref={ref}>
        <Icon onClick={onShow} name="tripod" color="#ffffff" size={14} title={t('$云台控制$')} />
      </span>
    </>
  )
}
export default Tripod
