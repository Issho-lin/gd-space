/*
 * @Author: linqibin
 * @Date: 2023-07-14 11:42:39
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-14 11:43:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
import styles from './Label.module.less'

const Label: React.FC<{ required?: boolean; children?: React.ReactNode }> = ({ children, required }) => {
  return (
    <span
      className={cx(styles.label, { [styles.required]: required })}
      style={{ marginRight: 16, marginBottom: 10 }}
    >
      {children}
    </span>
  )
}

export default Label
