import { ZoneActivity } from '@/api/zone'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useActivityApi() {
  const {
    run: getActivityPage,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneActivity.ReqActivityPage) => {
      const res = await ZoneActivity.getActivityPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addActivity, loading: addLoading } = useRequest(
    async (params: ZoneActivity.ReqAddActivity, onSuccess?: VoidFunction) => {
      const res = await ZoneActivity.addActivityApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateActivity, loading: updateLoading } = useRequest(
    async (params: ZoneActivity.ReqUpdateActivity, onSuccess?: VoidFunction) => {
      const res = await ZoneActivity.updateActivityApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: publishActivity } = useRequest(
    async (params: ZoneActivity.ReqPublishActivity) => {
      const res = await ZoneActivity.publishActivityApi(params)
      return res.code
    },
    { manual: true },
  )

  const { run: getActivityCount, data: statistics = [] } = useRequest(
    async (params?: { projectId?: number }) => {
      const res = await ZoneActivity.getActivityCountApi(params)
      const { code, data } = res
      if (code === 200) {
        return [
          {
            label: '全部',
            value: data.allCount ?? '--',
          },
          {
            label: '进行中',
            value: data.progressCount ?? '--',
          },
          {
            label: '未开始',
            value: data.pendCount ?? '--',
          },
          {
            label: '已结束',
            value: data.overCount ?? '--',
          },
        ]
      }
      return [
        {
          label: '全部',
          value: '--',
        },
        {
          label: '进行中',
          value: '--',
        },
        {
          label: '未开始',
          value: '--',
        },
        {
          label: '已结束',
          value: '--',
        },
      ]
    },
    { manual: true },
  )

  return {
    getActivityPage,
    records,
    total,
    loading,
    addActivity,
    addLoading,
    updateActivity,
    updateLoading,
    publishActivity,
    getActivityCount,
    statistics,
  }
}

export function useEnrollApi() {
  const {
    run: getActivityEnrollPage,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneActivity.ReqEnrollPage) => {
      const res = await ZoneActivity.getActivityEnrollPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: getActivityEnrollCount, data: statistics = [] } = useRequest(
    async (params: { activityId: number }) => {
      const res = await ZoneActivity.getActivityEnrollCountApi(params)
      const { code, data } = res
      if (code === 200) {
        return [
          {
            label: '全部',
            value: data.allCount,
          },
          {
            label: '待审核',
            value: data.pendApproveCount,
          },
          {
            label: '审核通过',
            value: data.approvedCount,
          },
          {
            label: '已驳回',
            value: data.rejectCount,
          },
          {
            label: '已取消',
            value: data.cancelCount,
          },
        ]
      }
      return [
        {
          label: '全部',
          value: '--',
        },
        {
          label: '待审核',
          value: '--',
        },
        {
          label: '审核通过',
          value: '--',
        },
        {
          label: '已驳回',
          value: '--',
        },
        {
          label: '已取消',
          value: '--',
        },
      ]
    },
    { manual: true },
  )

  const { run: getActivityEnrollDetail, data: enrollDetail } = useRequest(
    async (params: { enrollId: number }) => {
      const res = await ZoneActivity.getActivityEnrollDetailApi(params)
      if (res.code === 200) {
        const user = res.data?.personInfoList?.find((item) => item.isEnroller === 'Y')
        return {
          ...res.data,
          userName: user?.personName,
          userPhone: user?.personPhone,
          userCompony: user?.companyName,
        }
      }
    },
    { manual: true },
  )

  const { run: approveActivity, loading: approveLoading } = useRequest(
    async (params: ZoneActivity.ReqApproveActivity, onSuccess?: VoidFunction) => {
      const res = await ZoneActivity.approveActivityApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: exportActivityEnroll, loading: exportLoading } = useRequest(
    async (params: ZoneActivity.ReqExport) => {
      const res = await (<any>ZoneActivity.exportActivityEnrollApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  return {
    getActivityEnrollPage,
    total,
    records,
    loading,
    getActivityEnrollCount,
    statistics,
    getActivityEnrollDetail,
    enrollDetail,
    approveActivity,
    approveLoading,
    exportActivityEnroll,
    exportLoading,
  }
}

export function useActualApi() {
  const {
    run: getActivityActualPage,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneActivity.ReqActualPage) => {
      const res = await ZoneActivity.getActivityActualPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: exportActivityActual, loading: exportLoading } = useRequest(
    async (params: ZoneActivity.ReqExport) => {
      const res = await (<any>ZoneActivity.exportActivityActualApi(params))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  return {
    getActivityActualPage,
    records,
    total,
    loading,
    exportActivityActual,
    exportLoading,
  }
}
