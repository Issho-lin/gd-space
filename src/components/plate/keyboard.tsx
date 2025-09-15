/*
 * @Author: linqibin
 * @Date: 2022-02-23 17:22:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-08 15:27:18
 * @Description: 车牌号码键盘
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { useCallback, useEffect, useRef } from 'react'
import styles from './keyboard.module.less'

const reg_1 = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领]{1}/
const reg_2 = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领A-Z]{1}[A-Z]{1}/
// const reg_3 = /[领警港澳学挂]{1}$/

export const provice = [
  '京',
  '津',
  '沪',
  '渝',
  '冀',
  '豫',
  '云',
  '辽',
  '黑',
  '湘',
  '皖',
  '鲁',
  '新',
  '苏',
  '浙',
  '赣',
  '鄂',
  '桂',
  '甘',
  '晋',
  '蒙',
  '陕',
  '吉',
  '闽',
  '贵',
  '粤',
  '青',
  '藏',
  '川',
  '宁',
  '琼',
  '使',
  '领',
]
const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
const letters = [
  'Q',
  'W',
  'E',
  'R',
  'T',
  'Y',
  'U',
  'I',
  'O',
  'P',
  'A',
  'S',
  'D',
  'F',
  'G',
  'H',
  'J',
  'K',
  'L',
  'Z',
  'X',
  'C',
  'V',
  'B',
  'N',
  'M',
]
const specials = ['领', '警', '港', '澳', '学', '挂']

const PlateKeyboard: React.FC<{
  onChange: (v: string) => void
  value: string
}> = ({ onChange, value }) => {
  const _value = useRef('')

  const handleClick = useCallback(
    (e: React.MouseEvent, item) => {
      e.stopPropagation()
      _value.current += item
      onChange(_value.current)
    },
    [onChange],
  )

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      _value.current = _value.current.slice(0, _value.current.length - 1)
      onChange(_value.current)
    },
    [onChange],
  )

  const renderKey = useCallback(() => {
    if (reg_1.test(value)) {
      if (!reg_2.test(value)) {
        return letters.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <span key={index} className={styles.key} onClick={(e) => handleClick(e, item)}>
            {item}
          </span>
        ))
      } else if (value.length >= 6) {
        return numbers
          .concat(letters)
          .concat(specials)
          .map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <span key={index} className={styles.key} onClick={(e) => handleClick(e, item)}>
              {item}
            </span>
          ))
      } else {
        return numbers.concat(letters).map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <span key={index} className={styles.key} onClick={(e) => handleClick(e, item)}>
            {item}
          </span>
        ))
      }
    } else {
      return provice.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={index} className={styles.key} onClick={(e) => handleClick(e, item)}>
          {item}
        </span>
      ))
    }
  }, [handleClick, value])

  useEffect(() => {
    _value.current = value
  }, [value])

  return (
    <div className={styles.keyboard}>
      {renderKey()}
      <span className={styles.key} onClick={handleDelete}>
        <Icon name="delete-key" size={18} />
      </span>
    </div>
  )
}
export default PlateKeyboard
