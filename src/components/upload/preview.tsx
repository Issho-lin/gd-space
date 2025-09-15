/*
 * @Author: linqibin
 * @Date: 2022-02-23 11:45:19
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-15 10:00:37
 * @Description: 可预览的上传组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { Upload, Icon } from '@/components'
import cx from 'classnames'
import { PreviewImgModal } from '@/components/img/preview'
import styles from './preview.module.less'
import { useTranslation } from 'react-i18next'
type PropsType = {
  onSuccess?: (url: string) => void
  defaultImg?: string
  width?: number
  height?: number
  onRemove?: () => void
  icon?: React.ReactElement
  children?: React.ReactNode
}
const UploadWithPreview: React.FC<PropsType> = ({
  onSuccess,
  defaultImg,
  children,
  width = 120,
  height = 80,
  onRemove,
  icon,
}) => {
  const { t } = useTranslation('components')
  const [prevImg, setPrevImg] = useState<string>()
  const [hover, setHover] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const onUploadSuccess = useCallback(
    (res, url) => {
      setPrevImg(url)
      onSuccess?.(res)
    },
    [onSuccess],
  )
  useEffect(() => {
    setPrevImg(defaultImg)
  }, [defaultImg])
  return (
    <>
      <div
        className={styles.uploader}
        style={{
          width,
          height,
        }}
      >
        <div
          className={styles.selector}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {prevImg ? (
            <div className={styles['preview-img']}>
              <div
                className={cx(styles.mask, {
                  [styles['show-mask']]: hover,
                })}
              >
                <Icon
                  onClick={() => {
                    setPrevImg(undefined)
                    onRemove?.()
                  }}
                  title={t('$删除重传$')}
                  color="#ffffff"
                  size={14}
                  name="close"
                />
                <Icon
                  name="preview"
                  title={t('$预览$')}
                  color="#ffffff"
                  size={16}
                  onClick={() => {
                    setShowPreview(true)
                  }}
                />
              </div>
              <img src={prevImg} alt="" />
            </div>
          ) : (
            <>
              <Upload
                width={width}
                height={height}
                bordered={false}
                preview={false}
                onSuccess={onUploadSuccess}
              >
                {children}
              </Upload>
              {!!icon &&
                React.cloneElement(icon, {
                  className: styles.icon,
                })}
            </>
          )}
        </div>
      </div>
      <PreviewImgModal visible={showPreview} onCancel={() => setShowPreview(false)} src={prevImg} />
    </>
  )
}
export default UploadWithPreview
