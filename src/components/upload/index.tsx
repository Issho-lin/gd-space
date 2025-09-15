/*
 * @Author: linqibin
 * @Date: 2022-01-20 14:13:25
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-20 11:34:20
 * @Description: 图片上传
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { Upload, Spin, message } from 'antd'
import cx from 'classnames'
import { useApi } from '@/hooks'
import { Icon } from '@/components'
import { fileToBase64 } from '@/utils/file'
import styles from './index.module.less'

const _Upload: React.FC<{
  onSuccess?: (res: string, url: string) => void
  className?: string
  avatarSize?: number
  size?: number
  width?: number
  height?: number
  text?: React.ReactNode
  imgUrl?: string
  mintype?: string[]
  noSurvey?: boolean
  accept?: string
  onChange?: (res: any) => void
  value?: string
  bordered?: boolean
  preview?: boolean
  style?: React.CSSProperties
  children?: React.ReactNode
}> = ({
  onSuccess,
  className,
  size = 200,
  width,
  height,
  text,
  imgUrl,
  mintype = ['image/jpeg', 'image/jpg', 'image/png', 'image/x-icon', 'image/vnd.microsoft.icon'],
  noSurvey,
  accept = 'image/jpeg,image/jpg,image/png,image/x-icon,image/vnd.microsoft.icon',
  children,
  bordered = true,
  preview = true,
  style,
}) => {
  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()
  const [loading, setLoading] = useState(false)
  const [dataUrl, setDataUrl] = useState<string>()
  const beforeUpload = useCallback(
    (file) => {
      // const res = await readBuffer(file)
      // console.log(res)
      const isJPG = mintype.includes(file.type)
      if (!isJPG) {
        message.error('请上传.jpg、.png或.ico格式的图片')
      }
      const isLt4M = file.size < 4 * 1024 * 1024
      if (!isLt4M) {
        message.warning('图片大小不能超过4MB!')
      }
      return isJPG && isLt4M
    },
    [mintype],
  )
  const handleCustomRequest = useCallback(
    async ({ file }) => {
      setLoading(true)
      // const _file = await compressor(file)
      const res = await dispatchUploadFile(
        {
          file,
        },
        {
          __NO_SURVEY__: noSurvey,
        },
      )
      setLoading(false)
      if (!res) {
        return
      }
      const base64 = await fileToBase64(file)
      if (typeof base64 === 'string') {
        setDataUrl(base64)
        onSuccess?.(res, base64)
      }
    },
    [dispatchUploadFile, onSuccess, noSurvey],
  )

  useEffect(() => {
    setDataUrl(imgUrl)
  }, [imgUrl])

  return (
    <Upload
      name="file"
      showUploadList={false}
      maxCount={1}
      className={cx(styles['avatar-uploader'], className ? styles[className] : '')}
      beforeUpload={beforeUpload}
      customRequest={handleCustomRequest}
      accept={accept}
    >
      {preview && dataUrl ? (
        <div style={{ width: width || size, height: height || size }}>
          <img
            className={cx(styles['preview-img'], { [styles.borderless]: !bordered })}
            src={dataUrl}
            alt=""
          />
        </div>
      ) : (
        <>
          {children || (
            <div
              style={{ width: width || size, height: height || size, ...style }}
              className={cx(styles['upload-button'], { [styles.borderless]: !bordered })}
            >
              {loading ? <Spin /> : <Icon name="add" size={28} color="#C8DFF2" />}
              {text}
            </div>
          )}
        </>
      )}
    </Upload>
  )
}

export default _Upload
