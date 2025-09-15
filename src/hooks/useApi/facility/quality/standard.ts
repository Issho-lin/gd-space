import { QualityStandard } from '@/api/facility'
import { useCallback, useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
/** 品质标准 计划管理 */
export function useQualityStandardPlanApi() {
  const [total, setTotal] = useState<number>()
  const [qualityStandardPlanList, setQualityStandardPlanList] = useState<
    QualityStandard.ResStandardPlanItem[]
  >([])
  // 分页
  const { run: fetchQualityStandardList, loading } = useRequest(
    async (params: QualityStandard.ReqStandardPlanList) => {
      try {
        const res = await QualityStandard.getStandardPlanApi(params)
        const { code, data } = res
        if (code === 200) {
          setQualityStandardPlanList(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 添加 OR 修改
  const fetchAddOrUpdateStandardPlan = useRequest(
    async (params: QualityStandard.ReqAddStandardPlan, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.addOrUpdateStandardPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 删除
  const fetchDeleteStandardPlan = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.deleteStandardPlanApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const [standardPlanInfo, setStandardPlanInfo] = useState<QualityStandard.ResStandardPlanInfo[]>(
    [],
  )
  // 根据 id 查询 计划信息
  const fetchQueryStandardPlanInfo = useCallback(async (params?: { id: number }) => {
    try {
      const res = await QualityStandard.queryStandardPlanInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setStandardPlanInfo(data.map((item) => ({ ...item, value: item.id, label: item.planName })))
      }
    } catch (error) {}
  }, [])
  const [relationalList, setRelationalList] = useState<QualityStandard.ResRelationalStandardPlan>()
  // 计划关联 关联指标
  const fetchRelationalStandardPlan = useRequest(
    async (params: QualityStandard.ReqRelationalStandardPlan) => {
      try {
        const res = await QualityStandard.getRelationalStandardPlanApi(params)
        const { code, data } = res
        if (code === 200) {
          setRelationalList(data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const [recordPlan, setRecordPlan] = useState<QualityStandard.ResDetailRecordStandardPlan[]>([])
  // 计划关联 调整记录
  const fetchRecordStandardPlan = useRequest(async (params: { id: number }) => {
    try {
      const res = await QualityStandard.detailRecordStandardPlanApi(params)
      const { code, data } = res
      if (code === 200) {
        setRecordPlan(data)
      }
    } catch (error) {}
  }, { manual: true })
  // 修改 计划状态
  const fetchStandardPlanStatus = useRequest(
    async (params: QualityStandard.ReqStandardPlanStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.setStandardPlanStatus(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const [allPlanInfo, setAllPlanInfo] = useState<QualityStandard.ResStandardPlanInfo[]>([])
  // 考核指标 所属计划 过滤 下拉
  const fetchQueryAllPlanInfo = useCallback(async () => {
    const res = await QualityStandard.queryAllPlanInfoApi()
    const { code, data } = res
    if (code === 200) {
      setAllPlanInfo(data.map((item) => ({ ...item, value: item.id, label: item.planName })))
    }
  }, [])
  return {
    total,
    loading,
    qualityStandardPlanList,
    standardPlanInfo,
    relationalList,
    recordPlan,
    allPlanInfo,
    fetchRecordStandardPlan,
    fetchQueryStandardPlanInfo,
    fetchQualityStandardList,
    fetchRelationalStandardPlan,
    fetchAddOrUpdateStandardPlan,
    fetchDeleteStandardPlan,
    fetchStandardPlanStatus,
    fetchQueryAllPlanInfo,
  }
}
/** 品质标准 考察指标 */
export function useQualityStandardMetricsApi() {
  const [total, setTotal] = useState<number>()
  const [standardMetricsList, setStandardMetricsList] = useState<
    QualityStandard.ResStandardMetricsItem[]
  >([])
  const { run: fetchStandardMetricsList, loading } = useRequest(
    async (params: QualityStandard.ReqStandardMetricsList) => {
      try {
        const res = await QualityStandard.getStandardMetricsApi(params)
        const { code, data } = res
        if (code === 200) {
          setStandardMetricsList(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchDeleteMetrics = useCallback(
    async (params: QualityStandard.ReqDleStandardMetrics, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.deleteStandardMetricsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const fetchStandardMetricsStatus = useRequest(
    async (params: QualityStandard.ReqStandardMetricsStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.setStandardMetricsStatus(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchAddMetrics = useRequest(
    async (params: QualityStandard.ReqAddStandardMetrics, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityStandard.addStandardMetricsApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchCreateMetricsTask = useRequest(async (id: number, onSuccess?: VoidFunction) => {
    try {
      const res = await QualityStandard.createMetricsTaskApi(id)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, { manual: true })
  const fetchMetricsimportExcelTemplate = useCallback(async () => {
    try {
      const res: any = await QualityStandard.downloadMetricsimportExcelTemplate()
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  const fetchExportStandardMetrics = useRequest(
    async (params: QualityStandard.ReqExportStandardMetrics) => {
      try {
        const res: any = await QualityStandard.exportStandardMetricsApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchUpdateStandardMetrics = useRequest(
    async (params: QualityStandard.ReqUpdateStandardMetrics, onSuccess?: VoidFunction) => {
      try {
        const res: any = await QualityStandard.updateStandardMetricsApi(params)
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
    loading,
    standardMetricsList,
    fetchStandardMetricsList,
    fetchDeleteMetrics,
    fetchStandardMetricsStatus,
    fetchUpdateStandardMetrics,
    fetchAddMetrics,
    fetchCreateMetricsTask,
    fetchMetricsimportExcelTemplate,
    fetchExportStandardMetrics,
  }
}
