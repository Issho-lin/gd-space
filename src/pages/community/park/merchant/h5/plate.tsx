/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2022-03-10 10:31:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 10:18:50
 * @Description: 车牌号码输入
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useMemo, useState } from 'react'
import cx from 'classnames'
import { provice, provinceSlice, letters, letterSlice, numbers, specials } from './const'
import styles from './plate.vw.module.less'

const LicensePlate: React.FC<{
  onSubmit?: (s: string) => void
}> = ({ onSubmit }) => {
  const [shadow] = useState(new Array(8).fill(1))
  const [active, setActive] = useState(0)
  const [cph, setCph] = useState<string[]>([])
  const [showKeyboard, setShowKeyboard] = useState(true)

  const isOk = useMemo(() => {
    return cph.length >= 6 && !cph.filter((_item, index) => index < 6).includes('')
  }, [cph])

  const onCphInputClick = useCallback((idx) => {
    setActive(idx)
    setShowKeyboard(true)
  }, [])

  const onBoardClick = useCallback(
    ({ target }) => {
      if (target.tagName !== 'SPAN') {
        return
      }
      const { className } = target
      if (!className.startsWith('k-') && active < 8) {
        setCph((c) => {
          c[active] = target.textContent
          return [...c]
        })
        setActive((i) => {
          if (i === 7) {
            return i
          }
          return i + 1
        })
      }
      if (className.startsWith('k-del')) {
        setCph((c) => {
          c[active] = ''
          return [...c]
        })
        setActive((i) => {
          if (i === 0) {
            return i
          }
          return i - 1
        })
      }
      if (className.startsWith('k-done')) {
        onSubmit?.(cph.join(''))
      }
    },
    [active, cph, onSubmit],
  )

  const renderKeyboard = useCallback(() => {
    if (active === 0) {
      return (
        <div>
          {provinceSlice.map((s, i) => (
            <div key={i} className={styles.keyboard}>
              {provice.slice(...s).map((item) => (
                <span key={item}>{item}</span>
              ))}
              {s.length === 1 && <span className={styles['k-del']} />}
            </div>
          ))}
        </div>
      )
    }
    return (
      <div>
        {active > 1 && (
          <div className={styles.keyboard}>
            {numbers.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
        {letterSlice.map((ls, i) => (
          <div key={i} className={styles.keyboard}>
            {ls.length === 1 && active < 6 && isOk && (
              <span className={cx(styles['k-done'], styles['k-done2'])}>完成</span>
            )}
            {letters.slice(...ls).map((item) => (
              <span key={item}>{item}</span>
            ))}
            {ls.length === 1 && <span className={styles['k-del']} />}
          </div>
        ))}
        {active >= 6 && (
          <div className={styles.keyboard}>
            {specials.map((item) => (
              <span key={item}>{item}</span>
            ))}
            <span className={styles['k-done']}>完成</span>
          </div>
        )}
      </div>
    )
  }, [active, isOk])

  return (
    <div className={cx(styles.noselect, styles['license-plate'])}>
      <div className={styles['cph-box']}>
        <h3 className={styles.title}>请输入车牌号</h3>
        <div className={cx(styles['cph-wrap'], styles['cph-wrap-shadow'])}>
          {shadow.map((_item, index) => (
            <span
              key={index}
              onClick={() => onCphInputClick(index)}
              className={cx(styles.input, { [styles.active]: active === index })}
            >
              {cph[index] || (index === 7 ? '+' : '')}
            </span>
          ))}
        </div>
      </div>
      <div
        onClick={onBoardClick}
        className={cx(styles['keyboard-wrap'], { [styles['show-keyboard']]: showKeyboard })}
      >
        <div className={styles['close-key']}>
          <a onClick={() => setShowKeyboard(false)}>关闭</a>
        </div>
        {renderKeyboard()}
      </div>
    </div>
  )
}
export default LicensePlate
