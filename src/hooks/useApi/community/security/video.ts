/*
 * @Author: linqibin
 * @Date: 2022-04-07 17:23:40
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-06 15:38:41
 * @Description: 视频资源api相关hooks
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { SecurityVideo } from '@/api/community'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useAliyunLiveApi() {
  const [videoUrl, setVideoUrl] = useState('')
  const [productCode, setProductCode] = useState('')
  const [accessToken, setAccessToken] = useState<string>()
  const [deviceStatus, setDeviceStatus] = useState<string>('online')
  const [eventList, setEventList] = useState<SecurityVideo.EventType[]>([])
  const { runAsync: fetchAliyunVideoLive, loading } = useRequest(
    async (
      params: { devId: number | string; hasEvent?: boolean },
      info: boolean = true,
      config?: any,
    ) => {
      try {
        const res = await SecurityVideo.fetchAliyunVideoLiveApi(params, config)
        const { code, data } = res
        if (code === 55) {
          setDeviceStatus('offline')
          return
        }
        if (code === 200) {
          if (!data.videoUrl && !config?.__NO_SURVEY__) {
            if (info) {
              message.info('未获取到视频资源，请检查设备是否开启')
            }
            setDeviceStatus('noSource')
            return
          }
          setDeviceStatus('online')
          setVideoUrl(data.wsVideoUrl || data.videoUrl)
          setProductCode(data.productCode)
          setAccessToken(data.accessToken)
          setEventList(data.eventList)
          return data
        }
      } catch (err) {}
    },
    { manual: true, loadingDelay: 500 },
  )
  return {
    fetchAliyunVideoLive,
    videoUrl,
    setVideoUrl,
    eventList,
    loading,
    productCode,
    setProductCode,
    accessToken,
    deviceStatus,
  }
}

export function useAliyunLocalApi() {
  const [streamId, setStreamId] = useState('')
  const [vodUrl, setVodUrl] = useState('')
  const [videoPlayPlugin, setVideoPlayPlugin] = useState(1)
  const [eventList, setEventList] = useState<SecurityVideo.EventType[]>([])
  const fetchAliyunVideoLocal = useCallback(async (params: SecurityVideo.FetchAliLocalParams) => {
    try {
      const res = await SecurityVideo.fetchAliyunVideoLocalApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        if (!data.vodUrl) {
          message.info('未获取到视频资源，请检查设备是否开启')
          return data
        }
        setStreamId(data.streamId)
        setVodUrl(data.vodUrl)
        setVideoPlayPlugin(data.videoPlayPlugin)
        setEventList(data.eventList)
        return data
      }
    } catch (error) {}
  }, [])
  return {
    fetchAliyunVideoLocal,
    vodUrl,
    eventList,
    videoPlayPlugin,
    streamId,
  }
}

export function useEzuikitRecAreaApi() {
  const [recArea, setRecArea] = useState<SecurityVideo.RecAreaType[]>([])
  const fetchEzuikitHistoryRecArea = useCallback(async (params: SecurityVideo.RecAreaParams) => {
    try {
      const res = await SecurityVideo.fetchEzuikitHistoryRecAreaApi(params)
      const { code, data } = res
      if (code === 200) {
        setRecArea(data)
      }
    } catch (err) {}
  }, [])
  return {
    recArea,
    fetchEzuikitHistoryRecArea,
  }
}

export function usePtzControlApi() {
  const { runAsync: dispatchPtzControl, loading } = useRequest(
    async (params: SecurityVideo.ReqPtzControl, onSuccess?: VoidFunction) => {
      const res = await SecurityVideo.ptzControlApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res
    },
    { manual: true },
  )

  return {
    dispatchPtzControl,
    loading,
  }
}

export function useRandVideo() {
  const {
    runAsync: getVideoList,
    data: videoList,
    loading,
  } = useRequest(
    async (params: SecurityVideo.ReqVideoRand) => {
      const res = await SecurityVideo.getVideoRandApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    getVideoList,
    videoList,
    loading,
  }
}

export function useStopVideoApi() {
  const { runAsync: stopLocalVideo } = useRequest(
    async (params: { devId: number; streamId: string }, onSuccess?: VoidFunction) => {
      const res = await SecurityVideo.stopLocalVideoApi(params)
      if (res.code === 200) {
        onSuccess?.()
        return res.data
      }
      return []
    },
    { manual: true },
  )

  return {
    stopLocalVideo,
  }
}
