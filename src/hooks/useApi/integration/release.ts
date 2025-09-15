/*
 * @Author: linqibin
 * @Date: 2023-02-15 16:29:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:12:01
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Release } from '@/api/integration'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export interface IMediaTypeTree {
  title: string
  key: number
  sort: number
  parentId?: number
  children: IMediaTypeTree[]
}

function reconcile(data: Release.MediaTypeTreeType[], level = 1): IMediaTypeTree[] {
  if (!data) {
    return []
  }
  return data.map((item) => ({
    title: item.typeName,
    key: item.id,
    sort: item.sort,
    parentId: item.parentId,
    className: `level-${level}`,
    children: reconcile(item.children, level + 1),
  }))
}

export function useMediaTypeApi() {
  const [mediaTypeTree, setMediaTypeTree] = useState<IMediaTypeTree[]>([])
  /** 媒体分类树 */
  const fetchMediaTypeTree = useCallback(async () => {
    try {
      const res = await Release.fetchMediaTypeTreeApi()
      const { code, data } = res
      if (code === 200) {
        setMediaTypeTree(reconcile(data))
      }
    } catch (error) {}
  }, [])
  /** 添加媒体分类 */
  const dispatchAddMediaType = useCallback(
    async (params: Release.AddMediaTypeParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.addMediaTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 编辑媒体分类 */
  const dispatchEditMediaType = useCallback(
    async (params: Release.EditMediaTypeParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.editMediaTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 删除媒体分类 */
  const dispatchDeleteMediaType = useCallback(
    async (params: { ids: string }, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.deleteMediaTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    mediaTypeTree,
    fetchMediaTypeTree,
    dispatchAddMediaType,
    dispatchEditMediaType,
    dispatchDeleteMediaType,
  }
}

export function useMediaInfoApi() {
  const [total, setTotal] = useState(0)
  const [mediaList, setMediaList] = useState<Release.MediaListType[]>([])
  const [mediaOptions, setMediaOptions] = useState<any>([])
  /** 查询媒体列表 */
  const { run: fetchMediaList, loading } = useRequest(
    async (params: Release.MediaListParams & PageType) => {
      try {
        const res = await Release.fetchMediaListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMediaList(
            data.data.map((item) => ({
              ...item,
              suffix: item.fileUrl?.split('.')[1]?.toLocaleUpperCase(),
            })),
          )
          setMediaOptions(
            data.data?.map((item: any) => {
              return {
                label: item.mediaName,
                value: item.id,
              }
            }),
          )
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 新增媒体 */
  const dispatchAddMedia = useRequest(
    async (params: Release.AddMediaParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.addMediaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 编辑媒体 */
  const dispatchEditMedia = useRequest(
    async (params: Release.EditMediaParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.editMediaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 删除媒体 */
  const dispatchDeleteMedia = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.deleteMediaApi(params)
        if (res.code === 200) {
          onSuccess?.()
          message.success(res.message)
        }
      } catch (error) {}
    },
    [],
  )
  /** 媒体内容附件上传 */
  const dispatchUploadMedia = useCallback(
    async (params: { file: File }, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.uploadMediaApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 媒体内容下载 */
  const dispatchDownloadMedia = useRequest(
    async (params: { id: number }) => {
      try {
        const res = await (<any>Release.downloadMediaApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    total,
    mediaList,
    loading,
    mediaOptions,
    fetchMediaList,
    dispatchAddMedia,
    dispatchEditMedia,
    dispatchDeleteMedia,
    dispatchUploadMedia,
    dispatchDownloadMedia,
  }
}

export function useMediaSendApi() {
  const [total, setTotal] = useState(0)
  const [mediaList, setMediaList] = useState<Release.MediaListType[]>([])
  /** 查询媒体列表 */
  const fetchMediaList = useCallback(async (params: Release.MediaListParams & PageType) => {
    try {
      const res = await Release.fetchMediaListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setMediaList(data.data)
      }
    } catch (error) {}
  }, [])
  /** 发布 */
  const dispatchPublishMedia = useCallback(
    async (params: Release.PublishMediaParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.publishMediaApi(params)
        if (res.code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    dispatchPublishMedia,
    total,
    mediaList,
    fetchMediaList,
  }
}

//发布记录
export function usePublishRecordApi() {
  // 查询列表
  const [publishList, setPublishList] = useState([])
  const [total, setTotal] = useState(0)
  const { run: fetchPublishList, loading } = useRequest(
    async (params: Release.FetchPublishRecordParams) => {
      try {
        const res: any = await Release.fetchPublishRecordApi(params)
        const { code, data } = res
        if (code === 200) {
          setPublishList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 导出
  const { run: exportPublishRecord, loading: exportLoading } = useRequest(
    async (params: Release.ExportPublishRecordParams) => {
      try {
        const res = await (<any>Release.exportPublishRecordApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    publishList,
    total,
    loading,
    fetchPublishList,
    exportPublishRecord,
    exportLoading,
  }
}

//发布计划
export function usePublishPlanApi() {
  const [total, setTotal] = useState(0)
  const [publishPlanList, setPublishPlanList] = useState([])
  /** 列表 */
  const { run: fetchPublishPlanList, loading } = useRequest(
    async (params: Release.FetchPublishPlanParams) => {
      try {
        const res: any = await Release.fetchPublishPlanApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPublishPlanList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 新增 */
  const dispatchAddPublishPlan = useRequest(
    async (params: Release.AddPublishPlanParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.addPublishPlanApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 编辑 */
  const dispatchModifyPublishPlan = useRequest(
    async (params: Release.ModifyPublishPlanParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.modifyPublishPlanApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 启动控制 */
  const { run: dispatchEnablePublishPlan, loading: ctrlLoading } = useRequest(
    async (params: Release.EnablePublishPlanParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.enablePublishPlanApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 删除 */
  const dispatchDelPublishPlan = useCallback(
    async (params: Release.DelPublishPlanParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.delPublishPlanApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    loading,
    publishPlanList,
    fetchPublishPlanList,
    dispatchAddPublishPlan,
    dispatchModifyPublishPlan,
    dispatchEnablePublishPlan,
    dispatchDelPublishPlan,
    ctrlLoading,
  }
}

export function useDeviceApi() {
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState([])
  /** 背景音乐查询 */
  const fetchBgDeviceList = useCallback(async (params: Release.FetchBgDeviceListParams) => {
    try {
      const res: any = await Release.fetchBgDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data?.total)
        setDeviceList(data?.data)
      }
    } catch (error) {}
  }, [])

  const remoteOpenDevice = useCallback(
    async (params: Release.ReqRemoteOpenDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.remoteOpenDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    deviceList,
    fetchBgDeviceList,
    remoteOpenDevice,
  }
}

export function useMediaPropertyApi() {
  const [total, setTotal] = useState(0)
  const [mediaPropertyPages, setMediaPropertyPages] = useState<Release.ResMediaPropertyPages[]>([])
  const [allKeys, setAllKeys] = useState<number[]>([])
  const { run: getMediaPropertyPages, loading } = useRequest(
    async (params: Release.ReqMediaPropertyPages) => {
      try {
        const res = await Release.getMediaPropertyPagesApi(params)
        // @ts-ignore
        const { code, data, ext } = res
        if (code === 200) {
          setTotal(data.total)
          setMediaPropertyPages(data.data)
          if (params.pageNum === 1) {
            console.log(ext)
            setAllKeys(ext ?? [])
          }
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const dispatchRelease = useRequest(
    async (params: Release.ReqRelease, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.dispatchReleaseApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const batchCtrlVolume = useRequest(
    async (params: Release.ReqBatchCtrlVolume, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.batchCtrlVolumeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const batchCtrlPlay = useRequest(
    async (params: Release.ReqBatchCtrlPlay, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.batchCtrlPlayApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const { run: getMediaDeviceDetail, data: mediaDeviceDetail } = useRequest(
    async (params: { deviceId: number }) => {
      try {
        const res = await Release.getMediaDeviceDetailApi(params)
        if (res.code) {
          return res.data
        }
      } catch (error) {}
    },
  )

  return {
    total,
    loading,
    mediaPropertyPages,
    allKeys,
    getMediaPropertyPages,
    dispatchRelease,
    batchCtrlVolume,
    batchCtrlPlay,
    mediaDeviceDetail,
    getMediaDeviceDetail,
  }
}

export function useMediaListApi() {
  const [mediaInfoTotal, setMediaInfoTotal] = useState(0)
  const [mediaInfoPages, setMediaInfoPages] = useState<Release.ResMediaInfoPages[]>([])
  const [allKeys, setAllKeys] = useState<number[]>([])
  const { run: getMediaInfoPages, loading } = useRequest(
    async (params: Release.ReqMediaInfoPages) => {
      try {
        const res = await Release.getMediaInfoPagesApi(params)
        // @ts-ignore
        const { code, data, ext } = res
        if (code === 200) {
          setMediaInfoTotal(data.total)
          setMediaInfoPages(data.data)
          if (params.pageNum === 1) {
            console.log(ext)
            setAllKeys(ext ?? [])
          }
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    mediaInfoTotal,
    mediaInfoPages,
    setMediaInfoPages,
    setMediaInfoTotal,
    getMediaInfoPages,
    allKeys,
    loading,
  }
}

export function useDayPlayListApi() {
  const [typeTotal, setTypeTotal] = useState(0)
  const [typePages, setTypePages] = useState<Release.ResDayPlayTypePages[]>([])
  /** 获取日播表-分页 */
  const { run: getDayPlayTypePages, loading: typeLoading } = useRequest(
    async (params: Release.ReqDayPlayTypePages) => {
      try {
        const res = await Release.getDayPlayTypePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTypePages(data.records)
          setTypeTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const [typeList, setTypeList] = useState<Release.ResDayPlayTypeList[]>([])
  /** 获取日播表 */
  const getDayPlayTypeList = useCallback(async () => {
    try {
      const res = await Release.getDayPlayTypeListApi()
      if (res.code === 200) {
        setTypeList(res.data)
        return res.data
      }
    } catch (error) {}
  }, [])

  const [playPages, setPlayPages] = useState<Release.ResDayPlayPublishPages[]>([])
  const [playTotal, setPlayTotal] = useState(0)
  /** 获取日播表下的节目-分页 */
  const { run: getDayPlayPublishPages, loading: playLoading } = useRequest(
    async (params: Release.ReqDayPlayPublishPages) => {
      try {
        const res = await Release.getDayPlayPublishPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setPlayPages(data.records)
          setPlayTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  /** 删除日播表 */
  const deleteDayPlayType = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Release.deleteDayPlayTypeApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    typePages,
    typeTotal,
    typeLoading,
    getDayPlayTypePages,
    typeList,
    getDayPlayTypeList,
    playPages,
    playTotal,
    playLoading,
    getDayPlayPublishPages,
    deleteDayPlayType,
  }
}
