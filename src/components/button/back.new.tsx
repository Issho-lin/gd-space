/*
 * @Author: linqibin
 * @Date: 2022-12-15 10:20:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-31 09:34:43
 * @Description:
 *
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components'
import cx from 'classnames'
import styles from './back.new.module.less'

type IP = {
  text: React.ReactNode
  onBack?: () => void
  dir?: 'ltr' | 'rtl'
  className?: string
}
const Back: React.FC<IP> = ({ text, onBack, dir = 'ltr', className }) => {
  const navigate = useNavigate()
  return (
    <div className={cx(styles.title_box, styles[dir + '_box'])}>
      <h3
        className={cx(styles.title, styles[dir], className)}
        onClick={() => {
          if (onBack) {
            onBack()
          } else {
            navigate(-1)
          }
        }}
      >
        <span className={styles.icon}>
          <Icon name="back" size={13} />
        </span>
        {text}
      </h3>
    </div>
  )
}
export default Back
