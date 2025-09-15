/*
 * @Author: linqibin
 * @Date: 2023-08-28 17:24:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-18 11:12:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, Button, ButtonSeries, SubTitle } from '@/components'
import styles from './detail.module.less'
import MainWithCard from './withCard'
import { useNavigate } from 'react-router-dom'
import cx from 'classnames'
import React from 'react'
import throttle from 'lodash/throttle'
import { Space } from 'antd'
// import { history } from 'umi'

interface IP {
  title: string
  subTitle?: React.ReactNode
  mode?: 'submit' | 'overview'
  onSubmit?: () => void
  onBack?: () => void
  okText?: string
  cancelText?: string
  contentStyle?: React.CSSProperties
  children?: React.ReactNode
  confirmLoading?: boolean
  bordered?: boolean
  footer?: React.ReactNode
  extra?: React.ReactNode
  renderButton?: React.ReactNode
}

const DetailLayout: React.FC<IP> = ({
  title,
  subTitle,
  children,
  mode = 'overview',
  onSubmit,
  onBack,
  okText = '保存',
  cancelText = '取消',
  contentStyle,
  confirmLoading,
  bordered = true,
  footer,
  extra,
  renderButton,
}) => {
  const navigate = useNavigate()
  const onClick = throttle(
    () => {
      onSubmit?.()
    },
    500,
    { trailing: false },
  )
  return (
    <MainWithCard
      noGap
      borderRadius={12}
      card={
        <div className={cx(styles.tool, { [styles.borderless]: !bordered })}>
          {mode === 'submit' ? (
            <>
              <Space size="large">
                <SubTitle>{title}</SubTitle>
                {subTitle}
              </Space>
              {renderButton ? (
                renderButton
              ) : (
                <ButtonSeries>
                  <Button
                    onClick={() => {
                      if (onBack) {
                        onBack()
                        return
                      }
                      navigate(-1)
                    }}
                  >
                    {cancelText}
                  </Button>
                  <Button type="primary" onClick={onClick} loading={confirmLoading}>
                    {okText}
                  </Button>
                </ButtonSeries>
              )}
            </>
          ) : (
            <>
              <div className={styles.title}>
                <Back dir="rtl" text={title} onBack={onBack} />
                {subTitle}
              </div>
              {extra}
            </>
          )}
        </div>
      }
      mainClassName={cx(styles.main, { [styles['with-footer']]: !!footer })}
      contentStyle={contentStyle}
    >
      {children}
      {!!footer && <div className={styles.footer}>{footer}</div>}
    </MainWithCard>
  )
}
export default DetailLayout
