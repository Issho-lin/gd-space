/*
 * @Author: linqibin
 * @Date: 2022-02-10 14:25:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-23 16:40:26
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Upload, Icon } from '@/components'
import cx from 'classnames'
import { withCamera } from '@/hoc'
import { PreviewImgModal } from '@/components/img/preview'
import styles from './face.module.less'
// import { requireImage } from '@/utils/tool'
import { useTranslation } from 'react-i18next'
import { useUserStore } from '@store/user'
const Camera = withCamera(
  <div className={styles.camera}>
    <Icon name="camera" size={30} />
    拍照
  </div>,
)
const FaceUpload: React.FC<{
  onSuccess?: (res: string, url: string) => void
  defaultImg?: string
  value?: string
  onChange?: (v: string) => void
}> = ({ onSuccess, defaultImg, onChange, value }) => {
  const { t } = useTranslation('components')
  const imagePath = useUserStore((state) => state.imagePath)
  const [prevImg, setPrevImg] = useState<string>()
  const [hover, setHover] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const onUploadSuccess = useCallback(
    (res, url) => {
      setPrevImg(url)
      onSuccess?.(res, url)
      onChange?.(res)
    },
    [onChange, onSuccess],
  )
  useEffect(() => {
    setPrevImg(defaultImg)
  }, [defaultImg])

  useEffect(() => {
    if (value) {
      setPrevImg(imagePath + value)
    } else if (defaultImg) {
      setPrevImg(defaultImg)
    }
  }, [defaultImg, imagePath, value])
  return (
    <>
      <div className={styles.uploader}>
        <div
          className={styles.selector}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {prevImg && (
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
          )}
          <Camera noSurvey onConfirm={onUploadSuccess} />
        </div>
        <Upload size={100} bordered={false} preview={false} onSuccess={onUploadSuccess}>
          <div className={styles['upload-button']}>
            <Icon name="import" size={16} color="#2F73E6" />
            &nbsp;
            {/* <img src={requireImage('/src/assets/img/access/import.png')} /> */}
            {t('$图片导入$')}
          </div>
        </Upload>
      </div>
      <PreviewImgModal visible={showPreview} onCancel={() => setShowPreview(false)} src={prevImg} />
    </>
  )
}
export default FaceUpload
