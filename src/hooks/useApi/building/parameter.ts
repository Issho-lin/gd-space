import { useCallback, useState } from 'react'
import { Parameter } from '@/api/building'
import { message } from 'antd'
import { useRequest } from 'ahooks'

/** 参数配置*/
export function useStatisticalIndexApi() {
  const [total, setTotal] = useState(0)
  const [statisticalIndexList, setStatisticalIndexList] = useState([])

  const [totalInUpdate, setTotalInUpdate] = useState(0)
  const [pageInUpdateList, setPageInUpdateList] = useState([])

  /** 分页获取 */
  const { run: fetchStatisticalIndexList, loading } = useRequest(
    async (params: Parameter.fetchStatisticalIndexParams) => {
      try {
        const res: any = await Parameter.fetchStatisticalIndexApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setStatisticalIndexList(data?.data || [])
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 新增 */
  const dispatchAddStatisticalIndex = useRequest(
    async (params: Parameter.addStatisticalIndexParams, onSuccess?: () => void) => {
      try {
        const res = await Parameter.addStatisticalIndexApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑 */
  const dispatchUpdateStatisticalIndex = useRequest(
    async (params: Parameter.updateStatisticalIndexParams, onSuccess?: () => void) => {
      try {
        const res = await Parameter.updateStatisticalIndexApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        } else {
          message.success(res.data as string)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除 */
  const dispatchDelStatisticalIndex = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await Parameter.delStatisticalIndexApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 显示指标 */
  const dispatchShowStatisticalIndex = useRequest(
    async (params: Parameter.showStatisticalIndexParams, onSuccess?: () => void) => {
      try {
        const res = await Parameter.showStatisticalIndexApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 统计指标编辑里面的分页 */
  const { run: fetchPageInUpdateList, loading: pageInUpdateLoading } = useRequest(async (params: Parameter.fetchPageInUpdateParams) => {
    try {
      const res: any = await Parameter.fetchPageInUpdateApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotalInUpdate(data.total)
        setPageInUpdateList(data?.data || [])
      }
    } catch (error) {}
  }, { manual: true })

  const [devTotal, setDevTotal] = useState(0)
  const [buildDevList, setBuildDevList] = useState([])
  /** 楼栋关联设备分页查询 */
  const { run: fetchBuildDeviceList, loading: devLoading } = useRequest(async (params: Parameter.FetchBuildDevListParams) => {
    try {
      const res: any = await Parameter.fetchBuildDeviceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setDevTotal(data.total)
        setBuildDevList(data?.data || [])
      }
    } catch (error) {}
  }, { manual: true })

  // 删除指标设备
  const dispatchDeleteDev = useCallback(async (params: { id: string }, onSuccess?: () => void) => {
    try {
      const res = await Parameter.deleteDeviceApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])

  return {
    total,
    loading,
    statisticalIndexList,
    totalInUpdate,
    pageInUpdateList,
    pageInUpdateLoading,
    fetchStatisticalIndexList,
    dispatchAddStatisticalIndex,
    dispatchUpdateStatisticalIndex,
    dispatchDelStatisticalIndex,
    dispatchShowStatisticalIndex,
    fetchPageInUpdateList,
    devTotal,
    devLoading,
    buildDevList,
    fetchBuildDeviceList,
    dispatchDeleteDev,
  }
}
