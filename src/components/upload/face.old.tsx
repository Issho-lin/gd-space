/*
 * @Author: linqibin
 * @Date: 2022-01-20 14:16:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-19 11:04:28
 * @Description: 人脸上传
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Upload, Icon, Modal } from '@/components'
import cx from 'classnames'
import { withCamera } from '@/hoc'
import styles from './face.old.module.less'
import { useTranslation } from 'react-i18next'
const Camera = withCamera(
  <div className={styles.camera}>
    <Icon name="camera" size={18} color="#000000" />
    拍照
  </div>,
)
const FaceUpload: React.FC<{
  onSuccess?: (url: string) => void
  defaultImg?: string
}> = ({ onSuccess, defaultImg }) => {
  const { t } = useTranslation('components')
  const videoRef = useRef<HTMLVideoElement>(null)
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
                }}
                title={t('$删除重传$')}
                color="#ffffff"
                size={14}
                name="delete"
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
            {/* @ts-ignore */}
            <Camera video={videoRef.current} photoSize={430} />
            <Upload size={100} bordered={false} preview={false} onSuccess={onUploadSuccess}>
              <div className={styles['upload-button']}>
                <Icon name="picture" size={18} color="#000000" />
                {t('$导入$')}
              </div>
            </Upload>
          </>
        )}
      </div>
      <video
        ref={videoRef}
        style={{
          display: 'none',
        }}
        width="430"
        height="430"
        autoPlay
        muted
      />
      <Modal
        onCancel={() => {
          setShowPreview(false)
        }}
        visible={showPreview}
        footer={null}
        width={400}
        zIndex={1001}
      >
        <img
          src={prevImg}
          alt=""
          style={{
            width: '100%',
          }}
        />
      </Modal>
    </>
  )
}
export default FaceUpload
