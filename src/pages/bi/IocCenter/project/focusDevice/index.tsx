/*
 * @Author: liuyue
 * @Date: 2022-06-09 09:02:46
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-09 10:22:00
 * @Description: 重点区域监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import styles from './index.vw.module.less'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { TdWithCopy } from '@/components'
import Video from './video'
import { useUserResStore } from '@store/user'
import { requireImage } from '@/utils/tool'

const DeviceItem: React.FC<{ item: any }> = ({ item }) => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()
  const [videoSource, setVideoSource] = useState('')

  const [showVideo, setShowVideo] = useState(false)

  const fetchVideoSource = useCallback(
    async (id: number) => {
      if (!id) {
        return
      }
      const res = await fetchAliyunVideoLive({ devId: item.devId })
      if (!res?.wsVideoUrl && !res?.videoUrl) {
        return
      }
      console.log(item.deviceName, res.videoUrl, '--')

      setVideoSource(res.wsVideoUrl || res.videoUrl)
    },
    [fetchAliyunVideoLive, item.devId, item.deviceName],
  )

  return (
    <div className={styles.item}>
      <div className={styles.video}>
        <span
          className={styles.icon}
          onClick={() => {
            setShowVideo(true)
            fetchVideoSource(item.devId)
          }}
        />
      </div>
      <div className={styles.name}>
        <TdWithCopy>{item.deviceName}</TdWithCopy>
      </div>

      <Video
        visible={showVideo}
        deviceName={item.deviceName}
        onCancel={() => setShowVideo(false)}
        src={showVideo ? videoSource : ''}
        id={item.devId}
      />
    </div>
  )
}

const FocusDevice: React.FC<{
  data?: any[]
}> = ({ data }) => {
  // const { curOrg } = useModel('useOrgRes')
  const curOrg = useUserResStore((state) => state.curOrg)
  const { useFocusDeviceApi } = useApi('IOC')
  const { fetchFocusDevice, focusDevice, setFocusDevice } = useFocusDeviceApi()

  useEffect(() => {
    if (!curOrg.orgId) {
      return
    }
    fetchFocusDevice({ projectId: curOrg.orgId })
  }, [curOrg.orgId, fetchFocusDevice])

  useEffect(() => {
    if (!data) {
      return
    }
    setFocusDevice(data)
  }, [data, setFocusDevice])

  return (
    <div className={styles.focusDevice}>
      <div className={styles.scrollBox}>
        {focusDevice.length !== 0 &&
          focusDevice.map((item: any) => {
            return <DeviceItem item={item} key={item.devId} />
          })}

        {focusDevice.length === 0 && (
          <div className={styles.noData}>
            <img src={requireImage('/src/assets/img/ioc/empty.png')} alt="" />
            <span className={styles.text}>暂无数据</span>
          </div>
        )}
      </div>
    </div>
  )
}
export default FocusDevice
