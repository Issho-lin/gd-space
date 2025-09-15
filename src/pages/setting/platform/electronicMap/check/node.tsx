/*
 * @Author: linqibin
 * @Date: 2024-01-17 10:33:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 17:28:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Svg } from '@/components'
import type { Node } from '@antv/x6'
import { Popover } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import VideoModal from './video'
import { useApi } from '@/hooks'
import styles from './node.module.less'

const CustomNode: React.FC<{
  node: Node
  onClick?: (node: Node) => void
}> = ({ node, onClick }) => {
  const { subCategoryId, name, key: devId, isAlarm, isOnline } = node.getData() || {}

  const [visible, setVisible] = useState(false)

  const [videoSource, setVideoSource] = useState('')

  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, productCode, accessToken } = useAliyunLiveApi()

  const getVideoSource = useCallback(async () => {
    if (!devId) {
      return
    }
    const res = await fetchAliyunVideoLive({ devId })
    if (!res?.wsVideoUrl && !res?.videoUrl) {
      return res
    }
    setVideoSource(res.wsVideoUrl || res.videoUrl)
    return res
  }, [devId, fetchAliyunVideoLive])

  const onVisibleChange = async (v: boolean) => {
    if (!v) {
      setVisible(v)
      return
    }
    const res = await getVideoSource()
    if (res?.wsVideoUrl || res?.videoUrl) {
      setVisible(v)
    }
  }

  useEffect(() => {
    console.log('isAlarm---', typeof isAlarm, isAlarm ? 'emap_point' : 'emap_point-alarm')
  }, [isAlarm])

  useEffect(() => {
    console.log('videoSource---', videoSource)
  }, [videoSource])

  useEffect(() => {
    if (!visible) {
      setVideoSource('')
    }
  }, [visible])

  if (subCategoryId !== 'video_monitoring' || isAlarm) {
    return (
      <div className={styles.node} title={name} onClick={() => onClick?.(node)}>
        <span className={styles.dataName}>{name}</span>
        <Icon className={styles.icon} name={subCategoryId} size={12} color="#ffffff" />
        <Svg
          name={isAlarm ? 'emap_point-alarm' : isOnline ? 'emap_point' : 'emap_point-offline'}
          width="30px"
          height="30px"
        />
      </div>
    )
  }
  return (
    <Popover
      content={
        <VideoModal
          name={name}
          source={videoSource}
          productCode={productCode}
          accessToken={accessToken}
          onTokenRefresh={getVideoSource}
          onClose={() => setVisible(false)}
          visible={visible}
        />
      }
      fresh={true}
      trigger={['click']}
      open={visible}
      onOpenChange={onVisibleChange}
      placement="top"
      // @ts-ignore
      getPopupContainer={() => document.getElementById('canvas')}
    >
      <div className={styles.node} title={name}>
        <span className={styles.dataName}>{name}</span>
        <Icon className={styles.icon} name={subCategoryId} size={12} color="#ffffff" />
        <Svg
          name={isAlarm ? 'emap_point-alarm' : isOnline ? 'emap_point' : 'emap_point-offline'}
          width="30px"
          height="30px"
        />
      </div>
    </Popover>
  )
}

export default CustomNode
