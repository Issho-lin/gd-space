import { useCallback, useState } from 'react'
import { Lighting } from '@/api/integration'
import { useRequest } from 'ahooks'

export function useLightStrategyApi() {
  const [total, setTotal] = useState(0)
  const [strategyList, setStrategyList] = useState<Lighting.StrategyListType[]>([])
  /** 分页获取自控策略数据 */
  const { run: fetchLightStrategyList, loading } = useRequest(async (params: Lighting.FetchStrategyListParams) => {
    try {
      const res = await Lighting.fetchLightStrategyListApi(params)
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
  }, { manual: true })
  /** 新增自控策略 */
  const dispatchAddLightStrategy = useRequest(
    async (params: Lighting.AddLightStrategyParams, onSuccess?: () => void) => {
      try {
        const res = await Lighting.addLightStrategyApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 编辑自控策略 */
  const dispatchUpdateLightStrategy = useRequest(
    async (params: Lighting.UpdateLightStrategyParams, onSuccess?: () => void) => {
      try {
        const res = await Lighting.updateLightStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除自控策略 */
  const dispatchDelLightStrategy = useCallback(
    async (params: { strategyId: number }, onSuccess?: () => void) => {
      try {
        const res = await Lighting.deleteLightStrategyApi(params)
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
    fetchLightStrategyList,
    dispatchAddLightStrategy,
    dispatchUpdateLightStrategy,
    dispatchDelLightStrategy,
    loading
  }
}

/** 回路分组 */
export function useLoopGroupApi() {
  const [total, setTotal] = useState(0)
  const [loopGroupList, setLoopGroupLise] = useState([])

  const { run: fetchLoopGroupList, loading } = useRequest(async (params: Lighting.FetchLoopGroupParams) => {
    try {
      const res: any = await Lighting.fetchLoopGroupApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setLoopGroupLise(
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
  }, { manual: true })

  const { run: dispatchAddOrUpdateLoopGroup, loading: confirmLoading } = useRequest(
    async (params: Lighting.AddOrUpdataLoopGroupParams, onSuccess?: () => void) => {
      try {
        let dispatch = Lighting.addLoopGroupApi
        if (params.groupId) {
          dispatch = Lighting.updataLoopGroupApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const dispatchDeleteLoopGroup = useCallback(
    async (params: { groupId: number }, onSuccess?: () => void) => {
      try {
        const res = await Lighting.deleteLoopGroupApi(params)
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
    loopGroupList,
    fetchLoopGroupList,
    dispatchAddOrUpdateLoopGroup,
    dispatchDeleteLoopGroup,
    loading,
    confirmLoading
  }
}

/** 绑定策略 */
export function useBindStrategyApi() {
  const { run: fetchBindStrategy, loading } = useRequest(
    async (params: Lighting.BindStrategyParams, onSuccess?: () => void) => {
      try {
        const res: any = await Lighting.bindStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    fetchBindStrategy,
    loading
  }
}

/** 解绑策略 */
export function useUnBindStrategyApi() {
  const fetchUnBindStrategy = useCallback(
    async (params: Lighting.UnBindStrategyParams, onSuccess?: () => void) => {
      try {
        const res: any = await Lighting.unBindStrategyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    fetchUnBindStrategy,
  }
}

/** 获取策略集合 */
export function useFetchStrategyListApi() {
  const [strategyList, setStrategyList] = useState<any[]>([])
  const fetchStrategyList = useCallback(async (params: Lighting.fetchStrategyListParams) => {
    try {
      const res: any = await Lighting.fetchStrategyListApi(params)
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
    fetchStrategyList,
  }
}

/** 根据项目Id获取回路集合 */
export function useFetchLoopListApi() {
  const [loopList, setLoopList] = useState([])
  const fetchLoopList = useCallback(async (params: Lighting.fetchLoopByProjectIdParams) => {
    try {
      const res: any = await Lighting.fetchLoopByProjectIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setLoopList(data)
      }
    } catch (error) {}
  }, [])

  return {
    loopList,
    setLoopList,
    fetchLoopList,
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
  const { run: fetchLightLoopList, loading } = useRequest(async (params: Lighting.FetchLoopListParams) => {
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
  }, { manual: true })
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
    { manual: true }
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
    { manual: true }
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
    switchLoading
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

