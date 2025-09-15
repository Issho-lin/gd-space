/*
 * @Author: linqibin
 * @Date: 2022-01-19 16:28:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 09:54:40
 * @Description: 拍照
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { cloneElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import throttle from 'lodash/throttle'
import { useCamera, useApi } from '@/hooks'
import { Modal } from 'antd'
import { Icon } from '@/components'
import { dataUrlToFile, compressor } from '@/utils/file'
import styles from './withCamera.module.less'

type PropsType = {
  width?: number
  height?: number
  onConfirm?: (res: string, url: string) => void
  noSurvey?: boolean
}

const withCamera = (node: React.ReactElement) => {
  return ({ width = 540, onConfirm, noSurvey, ...rest }: PropsType & JSX.IntrinsicAttributes) => {
    const { useDispatchUploadFileApi } = useApi('Common')
    const { dispatchUploadFile } = useDispatchUploadFileApi()

    const videoRef = useRef<HTMLVideoElement>(null)

    const [showVideo, setShowVideo] = useState(false)

    const { openCamera, closeCamera, takePhoto, photo, resetPhoto } = useCamera({
      video: videoRef.current,
    })

    const onClick = useMemo(() => {
      return throttle(
        async () => {
          const res = await openCamera()
          if (res) {
            setShowVideo(true)
          }
        },
        500,
        {
          trailing: false,
        },
      )
    }, [openCamera])

    const handleConfirm = useCallback(async () => {
      if (photo) {
        const _file = dataUrlToFile(photo, `${new Date().getTime()}.png`)
        const file = await compressor(_file)
        const res = await dispatchUploadFile(
          { file },
          {
            __NO_SURVEY__: noSurvey,
          },
        )
        if (res) {
          onConfirm?.(res, photo)
          setShowVideo(false)
        }
      }
    }, [dispatchUploadFile, noSurvey, onConfirm, photo])

    const handleCancel = useCallback(() => {
      resetPhoto()
      openCamera()
    }, [openCamera, resetPhoto])

    useEffect(() => {
      if (!showVideo) {
        closeCamera()
        resetPhoto()
      }
    }, [closeCamera, resetPhoto, showVideo])

    return (
      <>
        {cloneElement(node, { ...rest, onClick })}
        <Modal
          open={showVideo}
          closable={false}
          maskClosable
          footer={null}
          // centered
          zIndex={1001}
          width={width}
          forceRender
          className="without-padding"
          onCancel={() => setShowVideo(false)}
        >
          <div className={styles.camera}>
            <div className={styles.tool}>
              <Icon
                name="close-circle-fill"
                size={15}
                color="#ed6a5e"
                onClick={() => setShowVideo(false)}
              />
            </div>
            <video
              ref={videoRef}
              className={styles.video}
              width={width}
              // height={height}
              autoPlay
              muted
              // style={{ objectFit: 'cover' }}
            />
            <span className={styles['take-icon']} onClick={takePhoto}>
              <Icon name="camera-2" color="#ffffff" size={30} />
            </span>
            {!!photo && (
              <div className={styles['preview-photo']}>
                <img src={photo} alt="" width={width} />
                <div className={styles['icon-group']}>
                  <span className={styles['reset-icon']} onClick={handleCancel}>
                    <Icon name="close" color="#ffffff" size={30} />
                  </span>
                  <span className={styles['confirm-icon']} onClick={handleConfirm}>
                    <Icon name="confirm" color="#ffffff" size={30} />
                  </span>
                </div>
              </div>
            )}
          </div>
        </Modal>
      </>
    )
  }
}

export default withCamera
