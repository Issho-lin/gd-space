/*
 * @Author: linqibin
 * @Date: 2023-02-08 16:09:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 16:37:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useMemo, useState } from 'react'
import { Music } from '@/api/integration'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useMusicApi() {
  const [total, setTotal] = useState(0)
  const [bgMusicList, setBgMusicList] = useState<Music.BgMusicListType[]>([])
  /** 背景音乐查询 */
  const fetchBgMusicList = useCallback(async (params: Music.FetchBgMusicListParams) => {
    try {
      const res = await Music.fetchBgMusicListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setBgMusicList(data.data)
      }
    } catch (error) {}
  }, [])
  /** 背景音乐导出 */
  const dispatchExportBgMusicList = useCallback(async (params: Music.FetchBgMusicListParams) => {
    try {
      const res = await (<any>Music.exportBgMusicListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  /** 启停控制 */
  const dispatchBgMusicSwichCtrl = useCallback(
    async (params: Music.BgMusicSwitchCtrlParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.bgMisocSwitchCtrlApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 音量控制 */
  const dispatchBgMusicVolumeCtrl = useCallback(
    async (params: Music.BgMusicVolumeCtrlParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.bgMusicVolumeCtrlApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    bgMusicList,
    fetchBgMusicList,
    dispatchExportBgMusicList,
    dispatchBgMusicSwichCtrl,
    dispatchBgMusicVolumeCtrl,
  }
}

export function useMusicInfoApi() {
  const [total, setTotal] = useState(0)
  const [musicInfoPages, setMusicInfoPages] = useState<Music.ResMusicInfoPage[]>([])
  const [allKeys, setAllKeys] = useState<string[]>([])

  const { runAsync: getMusicInfoPages, loading } = useRequest(async (params: Music.ReqMusicInfoPage & PageType) => {
    try {
      const res = await Music.getMusicInfoPagesApi(params)
      // @ts-ignore
      const { code, data, ext } = res
      if (code === 200) {
        setMusicInfoPages(data.data)
        setTotal(data.total)
        if (params.pageNum === 1) {
          setAllKeys(ext ?? [])
        }
      }
    } catch (error) {}
  }, { manual: true })

  const { run: exportMusicInfo, loading: exportLoading } = useRequest(async (params: Music.ReqMusicInfoPage) => {
    try {
      const res = await (<any>Music.exportMusicInfoApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  const [musicDirList, setMusicDirList] = useState<OptionsType[]>([])

  const getMusicDirList = useCallback(async (params: Music.ReqMusicDir) => {
    try {
      const res = await Music.getMusicDirListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMusicDirList(
          data.map((item) => ({
            value: item,
            label: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    total,
    musicInfoPages,
    getMusicInfoPages,
    exportMusicInfo,
    musicDirList,
    getMusicDirList,
    allKeys,
    loading,
    exportLoading
  }
}

export function useMusicDeviceApi() {
  const [total, setTotal] = useState(0)
  const [musicDevicePages, setMusicDevicePages] = useState<Music.ResMusicDevicePage[]>([])
  const [allKeys, setAllKeys] = useState<number[]>([])

  const { run: getMusicDevicePages, loading } = useRequest(async (params: Music.ReqMusicDevicePage & PageType) => {
    try {
      const res = await Music.getMusicDevicePages(params)
      // @ts-ignore
      const { code, data, ext } = res
      if (code === 200) {
        setTotal(data.total)
        setMusicDevicePages(data.data)
        if (params.pageNum === 1) {
          console.log(ext)
          setAllKeys(ext ?? [])
        }
      }
    } catch (error) {}
  }, { manual: true })

  const { run: exportMusicDevice, loading: exportLoading } = useRequest(async (params: Music.ReqMusicDevicePage) => {
    try {
      const res = await (<any>Music.exportMusicDeviceApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  const { run: setMusicDeviceVol, loading: volLoading } = useRequest(
    async (params: Music.ReqMusicDeviceVol, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.setMusicDeviceVolApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: controlMusicDevice, loading: ctrlLoading } = useRequest(
    async (params: Music.ReqControlMusicDevice, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.controlMusicDeviceApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: playMusicList, loading: playLoading } = useRequest(
    async (params: Music.ReqPlayMusicList, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.playMusicListApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: batchPlayMusicList, loading: batchPlayLoading } = useRequest(
    async (params: Music.ReqBatchPlay, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.batchPlayMusicApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: batchPauseMusicList, loading: batchPauseLoading } = useRequest(
    async (params: Music.ReqBatchPause, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.batchPauseMusicApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const { run: batchSetVol, loading: batchVolLoading } = useRequest(
    async (params: Music.ReqBatchSetVol, onSuccess?: VoidFunction) => {
      try {
        const res = await Music.batchSetVolApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    total,
    musicDevicePages,
    loading,
    getMusicDevicePages,
    exportMusicDevice,
    exportLoading,
    setMusicDeviceVol,
    volLoading,
    controlMusicDevice,
    ctrlLoading,
    playMusicList,
    playLoading,
    batchPlayMusicList,
    batchPlayLoading,
    allKeys,
    batchPauseMusicList,
    batchPauseLoading,
    batchSetVol,
    batchVolLoading
  }
}
export function useMusicProductApi() {
  const [musicProductList, setMusicProductList] = useState<Music.ResMusicProduct[]>([])
  const getMusicProductList = useCallback(async (params: Music.ReqMusicProduct) => {
    try {
      const res = await Music.getMusicProductListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMusicProductList(data)
      }
    } catch (error) {}
  }, [])

  const musicProductOptions = useMemo(() => {
    return musicProductList.map((item) => ({
      label: item.productName,
      value: item.productId,
      code: item.productCode,
      extra: item.gatewayId,
    }))
  }, [musicProductList])

  return {
    musicProductList,
    musicProductOptions,
    getMusicProductList,
  }
}
