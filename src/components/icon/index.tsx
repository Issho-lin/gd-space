import cx from 'classnames'
import React from 'react'
import styles from './index.module.less'

type TP = {
  name: string
  size?: number
  className?: string
  onClick?: (e: React.MouseEvent<HTMLElement, MouseEvent>) => void
  color?: string
  title?: string
  style?: React.CSSProperties
  disabled?: boolean
}

const Icon: React.FC<TP> = ({
  name,
  size = 14,
  onClick,
  className,
  color,
  title,
  style,
  disabled,
}) => {
  return (
    <i
      className={cx('iconfont', `icon-${name}`, className, { [styles.disabled]: disabled })}
      style={{ fontSize: size, color, ...style }}
      onClick={onClick}
      title={title}
    />
  )
}
export default Icon
