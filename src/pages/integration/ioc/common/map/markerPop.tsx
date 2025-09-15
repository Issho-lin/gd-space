/*
 * @Author: linqibin
 * @Date: 2021-12-06 09:27:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:33:48
 * @Description: 点位点击弹窗
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.vw.module.less'
import VideoPlayer from './live'
import cx from 'classnames'
import { useEffect, useState } from 'react'
import Video from '@/pages/bi/IocCenter/project/focusDevice/video'
import { cfz } from '@/components/charts/tool'
import { TdWithCopy, Svg } from '@/components'

const MarkerPop: React.FC<{
  markerPopShow: boolean
  markerSel: any
  showType: string
  videoSource: string
  deviceRunData: any
}> = ({ markerPopShow, markerSel, showType, videoSource, deviceRunData }) => {
  const [showVideo, setShowVideo] = useState(false)
  const scale = window.innerWidth / 1920

  const [positionX, setPositionX] = useState(0)
  const [positionY, setPositionY] = useState(0)

  useEffect(() => {
    if (markerPopShow && deviceRunData) {
      const left = parseInt(markerSel?.x || 0, 10)
      const top = parseInt(markerSel?.y || 0, 10)
      const clientWidth = document.documentElement.clientWidth || document.body.clientWidth
      const areaWidth = deviceRunData?.length !== 0 ? 316 * scale : 230 * scale
      const areaHeight =
        showType === 'video' ? 276 * scale : deviceRunData?.length !== 0 ? 210 * scale : 80 * scale

      const X =
        left - areaWidth / 2 - 403 * scale > areaWidth / 2
          ? clientWidth - 403 * scale - left > areaWidth / 2
            ? left - areaWidth / 2
            : left - areaWidth
          : left

      setPositionX(X)
      const Y =
        top - 54 * scale - (areaHeight + 20 * scale) > 0
          ? top - areaHeight - 20 * scale
          : top + 40 * scale

      setPositionY(Y)
    }
  }, [deviceRunData, markerPopShow, markerSel?.x, markerSel?.y, scale, showType])

  return (
    <div>
      {markerPopShow && positionX !== 0 && deviceRunData && (
        <div
          className={cx(
            styles.markerPop,
            showType === 'video' ? styles.videoPop : '',
            showType !== 'video' && deviceRunData?.length === 0 ? styles.accessPop : '',
          )}
          style={{ left: positionX, top: positionY }}
        >
          <div className={styles.title}>
            <TdWithCopy padding={0}> {markerSel?.deviceName}</TdWithCopy>
          </div>
          <div className={styles.spaceName}>{markerSel?.spaceName}</div>

          <span className={styles.icon}>
            {markerSel?.deviceStatus === 1 && (
              <Svg name="online" width={`${cfz(66)}`} height={`${cfz(24)}`} />
            )}
            {markerSel?.deviceStatus !== 1 && (
              <Svg name="offline" width={`${cfz(66)}`} height={`${cfz(24)}`} />
            )}
          </span>

          {showType === 'video' && (
            <div
              className={styles.video}
              onClick={() => {
                setShowVideo(true)
              }}
            >
              <VideoPlayer id="map-real-time-video" src={videoSource} />
            </div>
          )}

          {showType !== 'video' && (
            <div
              className={cx(styles.deviceRunData, deviceRunData.length === 1 ? styles.only : '')}
            >
              {deviceRunData.length !== 0 &&
                deviceRunData.map((item: any) => {
                  return (
                    <div className={styles.deviceRunDataItem} key={item.DataItemID}>
                      <div className={styles.val}>{item.collectData}</div>
                      <div className={styles.name}>
                        <TdWithCopy style={{ fontSize: '12px' }}>
                          {item.dataItemName} {item.unit ? '(' + item.unit + ')' : ''}
                        </TdWithCopy>
                      </div>
                    </div>
                  )
                })}
            </div>
          )}

          <Video
            visible={showVideo}
            deviceName={markerSel?.deviceName}
            onCancel={() => setShowVideo(false)}
            src={showVideo ? videoSource : ''}
            id={markerSel?.devId}
          />
        </div>
      )}
    </div>
  )
}

export default MarkerPop
