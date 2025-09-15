/*
 * @Author: linqibin
 * @Date: 2022-01-19 14:52:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-02 16:58:27
 * @Description: antd-drawer
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer } from 'antd'
import { Back } from '@/components'
import cx from 'classnames'
import styles from './index.module.less'
import type { DrawerProps } from 'antd'

type PropsType = {
  subtitle?: string
  subtitleStyle?: React.CSSProperties
  onClose?: () => void
  // footer?: React.ReactNode
}

const $Drawer: React.FC<DrawerProps & PropsType> = ({
  children,
  className,
  title,
  onClose,
  subtitle,
  subtitleStyle,
  // footer,
  ...props
}) => {
  return (
    <Drawer
      className={cx('custom-drawer', className)}
      onClose={onClose}
      forceRender
      title={
        // <div className={styles.title}>
        //   <Icon
        //     type="rightArrow"
        //     size={18}
        //     color="#464545"
        //     onClick={(e: any) => onClose?.(e)}
        //     className={styles['right-arrow']}
        //   />
        //   {title}
        // </div>
        typeof title === 'string' ? <Back text={title} dir="ltr" onBack={onClose} /> : title
      }
      closeIcon={null}
      styles={{ footer: { padding: 16 } }}
      {...props}
    >
      {subtitle && (
        <h3 className={styles.subtitle} style={subtitleStyle}>
          {subtitle}
        </h3>
      )}
      <div className={styles.content}>{children}</div>
      {/* {
        footer && (
          <div className={styles.footer}>{footer}</div>
        )
      } */}
    </Drawer>
  )
}
export default $Drawer
