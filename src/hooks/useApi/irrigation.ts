import { useCallback, useState } from 'react'
import { Lighting } from '@/api/integration'
import { useRequest } from 'ahooks'
import { Irrigation } from '@api'
import { Device } from '@/api/building'

export function useIrrigationStrategyApi() {
  const [total, setTotal] = useState(0)
  const [strategyList, setStrategyList] = useState<Irrigation.ResIrrigationStrategy[]>([])
  /** 分页获取自控策略数据 */
  const { run: getStrategyList, loading } = useRequest(
    async (params: Irrigation.ReqIrrigationStrategy) => {
      try {
        const res = await Irrigation.getiIrrigationStrategyListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setStrategyList(
            data.data.map((item) => ({
              ...item,
              strategyContentArr: item.strategyContent ? JSON.parse(item.strategyContent) : [],
            })),
          )
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 新增自控策略 */
  const dispatchAddStrategy = useRequest(
    async (params: Irrigation.ReqAddIrrigationStrategy, onSuccess?: () => void) => {
      try {
        const res = await Irrigation.addIrrigationStrategyApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 编辑自控策略 */
  const dispatchUpdateStrategy = useRequest(
    async (params: Irrigation.ReqEditIrrigationStrategy, onSuccess?: () => void) => {
      try {
        const res = await Irrigation.editIrrigationStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 删除自控策略 */
  const dispatchDelStrategy = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await Irrigation.deleteIrrigationStrategyApi(params)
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
    strategyList,
    getStrategyList,
    dispatchAddStrategy,
    dispatchUpdateStrategy,
    dispatchDelStrategy,
    loading,
  }
}

/** 分组 */
export function useIrrigationGroupApi() {
  const [total, setTotal] = useState(0)
  const [irrigationGroupList, setIrrigationGroupList] = useState([])

  const { run: getIrrigationGroupPage, loading } = useRequest(
    async (params: Irrigation.ReqIrrigationGroupPage) => {
      try {
        const res: any = await Irrigation.getIrrigationGroupPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setIrrigationGroupList(
            data.data.map((item: any) => {
              return {
                ...item,
                bindStatus:
                  item.strategyId === null || (item.strategyId !== null && item.strategyId === -1)
                    ? 0
                    : 1,
              }
            }),
          )
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const { run: dispatchAddOrUpdateIrrigationGroup, loading: confirmLoading } = useRequest(
    async (params: Irrigation.ReqAddOrEditIrrigationGroup, onSuccess?: () => void) => {
      try {
        let dispatch = Irrigation.addIrrigationGroupApi
        if (params.id) {
          dispatch = Irrigation.editIrrigationGroupApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchDeleteIrrigationGroup = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await Irrigation.deleteIrrigationGroupApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    total,
    irrigationGroupList,
    getIrrigationGroupPage,
    dispatchAddOrUpdateIrrigationGroup,
    dispatchDeleteIrrigationGroup,
    loading,
    confirmLoading,
  }
}

/** 绑定策略 */
export function useBindStrategyApi() {
  const { run: bindIrrigationStrategy, loading } = useRequest(
    async (params: Irrigation.ReqBindIrrigationStrategy, onSuccess?: () => void) => {
      try {
        const res: any = await Irrigation.bindIrrigationStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    bindIrrigationStrategy,
    loading,
  }
}

/** 解绑策略 */
export function useUnBindStrategyApi() {
  const unBindIrrigationStrategy = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res: any = await Irrigation.unBindIrrigationStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    unBindIrrigationStrategy,
  }
}

type ResStrategyList = Irrigation.ResStrategy & { strategyContentArr: any[] }

/** 获取策略集合 */
export function useIrrigationStrategyList() {
  const [strategyList, setStrategyList] = useState<ResStrategyList[]>([])
  const getStrategyList = useCallback(async (params: { groupId: number }) => {
    try {
      const res: any = await Irrigation.getIrrigationStrategyByGroupIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setStrategyList(
          data.map((item: any) => ({
            ...item,
            strategyContentArr: item.strategyContent ? JSON.parse(item.strategyContent) : [],
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    strategyList,
    getStrategyList,
  }
}

/** 根据项目Id获取回路集合 */
export function useDeviceListApi() {
  const [deviceList, setDeviceList] = useState([])
  const { run: getIrrigationDeviceList, loading } = useRequest(
    async (params: { projectId: number }) => {
      try {
        const res: any = await Device.fetchDeviceListApi({
          projectId: params.projectId,
          pageNum: 1,
          pageSize: 9999,
          categoryId: 'smart_building_control',
          subCategoryId: 'water_intelligent_irrigation',
        })
        // @ts-ignore
        const { code, data } = res
        if (code === 200) {
          setDeviceList(data?.data || [])
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    deviceList,
    setDeviceList,
    getIrrigationDeviceList,
    loading,
  }
}

export type GroupTreeType = {
  title: string
  key: string
  projectId: number
  dataId: number
  dataType: 'project' | 'loopGroup'
  children: GroupTreeType[]
}

export function useLightLoopApi() {
  const [total, setTotal] = useState(0)
  const [loopList, setLoopList] = useState<Lighting.LoopListType[]>([])
  const [allKeys, setAllKeys] = useState<number[]>([])
  /** 分页获取回路照明数据 */
  const { run: fetchLightLoopList, loading } = useRequest(
    async (params: Lighting.FetchLoopListParams) => {
      try {
        const res = await Lighting.fetchLightLoopListApi(params)
        // @ts-ignore
        const { code, data, ext } = res
        if (code === 200) {
          setTotal(data.total)
          setLoopList(data.data)
          if (params.pageNum === 1) {
            setAllKeys(ext ?? [])
          }
        }
      } catch (error) {}
    },
    { manual: true },
  )
  /** 一键开关 */
  const { runAsync: dispatchLightBatchSwitch, loading: batchLoading } = useRequest(
    async (params: Lighting.LightBatchSwitchParams, onSuccess?: () => void) => {
      try {
        const res = await Lighting.lightBatchSwitchApi(params)
        // const { code } = res
        onSuccess?.()
        return res
      } catch (error) {}
    },
    { manual: true },
  )
  /** 单个开关 */
  const { run: dispatchLightSwitch, loading: switchLoading } = useRequest(
    async (params: Lighting.LightSwitchParams, onSuccess?: () => void) => {
      try {
        const res = await Lighting.lightSwitchApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const [loopGroupTree, setLoopGroupTree] = useState<GroupTreeType[]>([])
  const fetchLightLoopGroupTree = useCallback(async () => {
    try {
      const res = await Lighting.fetchLightLoopGroupTreeApi()
      const { code, data } = res
      if (code === 200) {
        setLoopGroupTree(
          data.map((item) => ({
            key: `project-${item.projectId}`,
            title: item.projectName,
            projectId: item.projectId,
            dataId: item.projectId,
            dataType: 'project',
            className: 'level-1',
            children: item.loopGroupList.map((li) => ({
              key: `loopGroup-${li.groupId}`,
              title: li.groupName,
              dataId: li.groupId,
              dataType: 'loopGroup',
              projectId: item.projectId,
              className: 'level-2',
              children: [],
            })),
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    total,
    loopList,
    fetchLightLoopList,
    dispatchLightBatchSwitch,
    dispatchLightSwitch,
    loopGroupTree,
    fetchLightLoopGroupTree,
    allKeys,
    loading,
    batchLoading,
    switchLoading,
  }
}

export function useLightCtrlProgressApi() {
  const [progressInfo, setProgressInfo] = useState<Lighting.ResProcessRateInfo>()
  const getProcessRateInfo = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Lighting.getProcessRateInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setProgressInfo(data)
        return data
      }
    } catch (error) {}
  }, [])

  const cancelLightControl = useCallback(
    async (params: { projectId: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Lighting.cancelLightControlApi(params)
        if (res.code === 200) {
          onSuccess?.()
          // getProcessRateInfo(params)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    progressInfo,
    getProcessRateInfo,
    cancelLightControl,
  }
}
