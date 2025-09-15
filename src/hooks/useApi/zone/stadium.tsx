import { ZoneStadium } from '@/api/zone'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import dayjs from 'dayjs'
import { useEffect, useMemo } from 'react'

export function useStadiumApi() {
  const {
    run: getStadiumPages,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumPages) => {
      const res = await ZoneStadium.getStadiumPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { runAsync: addStadium, loading: addLoading } = useRequest(
    async (params: ZoneStadium.ReqAddStadium, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.addStadiumApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
        return res.data
      }
    },
    { manual: true },
  )

  const { run: updateStadium, loading: updateLoading } = useRequest(
    async (params: ZoneStadium.ReqUpdateStadium, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.updateStadiumApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteStadium } = useRequest(
    async (params: { venueId: number }) => {
      const res = await ZoneStadium.deleteStadiumApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: activeVenue } = useRequest(
    async (params: ZoneStadium.ReqActiveVenue) => {
      const res = await ZoneStadium.activeVenueApi(params)
      return res.code
    },
    { manual: true },
  )

  return {
    getStadiumPages,
    total,
    records,
    loading,
    addStadium,
    addLoading,
    updateStadium,
    updateLoading,
    deleteStadium,
    activeVenue,
  }
}

export function useStadiumCategoryApi() {
  const {
    run: getStadiumCategory,
    data: records = [],
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumCategory) => {
      const res = await ZoneStadium.getStadiumCategoryApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: addStadiumCategory, loading: addLoading } = useRequest(
    async (params: ZoneStadium.ReqAddStadiumCategory, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.addStadiumCategoryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateStadiumCategory, loading: updateLoading } = useRequest(
    async (params: ZoneStadium.ReqUpdateStadiumCategory, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.updateStadiumCategoryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: setStadiumCategory, loading: confirmLoading } = useRequest(
    async (params: ZoneStadium.ReqSetStadiumCategory, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.setStadiumCategoryApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteStadiumCategory } = useRequest(
    async (params: { categoryId: number }) => {
      const res = await ZoneStadium.deleteStadiumCategoryApi(params)
      return res.code
    },
    { manual: true },
  )

  return {
    getStadiumCategory,
    records,
    loading,
    addStadiumCategory,
    addLoading,
    updateStadiumCategory,
    updateLoading,
    setStadiumCategory,
    confirmLoading,
    deleteStadiumCategory,
  }
}

export function useStadiumAreaApi() {
  const {
    run: getStadiumAreaPages,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumAreaPages) => {
      const res = await ZoneStadium.getStadiumAreaPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addStadiumArea, loading: addLoading } = useRequest(
    async (params: ZoneStadium.ReqAddStadiumArea, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.addStadiumAreaApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateStadiumArea, loading: updateLoading } = useRequest(
    async (params: ZoneStadium.ReqUpdateStadiumArea, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.updateStadiumAreaApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteStadiumArea } = useRequest(
    async (params: { areaId: number }) => {
      const res = await ZoneStadium.deleteStadiumAreaApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: batchDeleteStadiumArea } = useRequest(
    async (params: { areaIds: number[] }) => {
      const res = await ZoneStadium.batchDeleteStadiumAreaApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: activeStadiumArea } = useRequest(
    async (params: ZoneStadium.ReqActiveStadiumArea) => {
      const res = await ZoneStadium.activeStadiumAreaApi(params)
      return res.code
    },
    { manual: true },
  )

  return {
    getStadiumAreaPages,
    total,
    records,
    loading,
    addStadiumArea,
    addLoading,
    updateStadiumArea,
    updateLoading,
    deleteStadiumArea,
    batchDeleteStadiumArea,
    activeStadiumArea,
  }
}

export function useStadiumTimeRangeApi() {
  const {
    run: getStadiumTimeRangePages,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumTimeRangePages) => {
      const res = await ZoneStadium.getStadiumTimeRangePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addStadiumTimeRange, loading: addLoading } = useRequest(
    async (params: ZoneStadium.ReqAddStadiumTimeRange, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.addStadiumTimeRangeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateStadiumTimeRange, loading: updateLoading } = useRequest(
    async (params: ZoneStadium.ReqUpdateStadiumTimeRange, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.updateStadiumTimeRangeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteStadiumTimeRange } = useRequest(
    async (params: { timeId: number }) => {
      const res = await ZoneStadium.deleteStadiumTimeRangeApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: batchDeleteStadiumTimeRange } = useRequest(
    async (params: { timeIds: number[] }) => {
      const res = await ZoneStadium.batchDeleteStadiumTimeRangeApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: activeStadiumTimeRange } = useRequest(
    async (params: ZoneStadium.ReqActiveStadiumTimeRange) => {
      const res = await ZoneStadium.activeStadiumTimeRangeApi(params)
      return res.code
    },
    { manual: true },
  )

  return {
    getStadiumTimeRangePages,
    total,
    records,
    loading,
    addStadiumTimeRange,
    addLoading,
    updateStadiumTimeRange,
    updateLoading,
    deleteStadiumTimeRange,
    batchDeleteStadiumTimeRange,
    activeStadiumTimeRange,
  }
}

export function useStadiumPriceSchemeApi() {
  const {
    run: getStadiumPriceSchemePages,
    data: { total = 0, data: schemePages = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumPriceSchemePages) => {
      const res = await ZoneStadium.getStadiumPriceSchemePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const {
    run: getStadiumAreaTimeRangeList,
    data: { columns = [], records = [], priceList = [] } = {},
    loading: areaTimeRangeLoading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumAreaTimeRangeList) => {
      const res = await ZoneStadium.getStadiumAreaTimeRangeListApi(params)
      if (res.code === 200 && res.data?.length) {
        const _columns = [
          { field: 'timeInterval', title: '时段', width: 140 },
          ...res.data[0].areaPrices.map((item) => ({
            field: item.areaId,
            title: item.areaName,
            width: 120,
            editor: 'input-editor',
          })),
        ]
        const _priceList: number[] = []
        const _records = res.data.map((item) => {
          const row = { timeInterval: item.timeInterval, timeId: item.timeId }
          item.areaPrices.forEach((p) => {
            // console.log(p.price)
            row[p.areaId] = p.price
            if (p.price !== null) {
              _priceList.push(+p.price)
            }
          })
          return row
        })
        // console.log(_columns, _records, priceList)
        return { columns: _columns, records: _records, priceList: _priceList }
      }
      return { columns: [], records: [] }
    },
    { manual: true },
  )

  const { run: addStadiumPriceScheme, loading: addLoading } = useRequest(
    async (params: ZoneStadium.ReqAddStadiumPriceScheme, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.addStadiumPriceSchemeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateStadiumPriceScheme, loading: updateLoading } = useRequest(
    async (params: ZoneStadium.ReqUpdateStadiumPriceScheme, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.updateStadiumPriceSchemeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteStadiumPriceScheme } = useRequest(
    async (params: { planId: number }) => {
      const res = await ZoneStadium.deleteStadiumPriceSchemeApi(params)
      return res.code
    },
    { manual: true },
  )

  const { runAsync: batchDeleteStadiumPriceScheme, loading: deleteLoading } = useRequest(
    async (params: { planIds: number[] }) => {
      const res = await ZoneStadium.batchDeleteStadiumPriceSchemeApi(params)
      return res.code
    },
    { manual: true },
  )

  const { run: copyStadiumPriceScheme, loading: copyLoading } = useRequest(
    async (params: ZoneStadium.ReqCopyStadiumPriceScheme, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.copyStadiumPriceSchemeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getStadiumPriceSchemePages,
    total,
    schemePages,
    loading,
    getStadiumAreaTimeRangeList,
    columns,
    records,
    priceList,
    areaTimeRangeLoading,
    addStadiumPriceScheme,
    addLoading,
    updateStadiumPriceScheme,
    updateLoading,
    deleteStadiumPriceScheme,
    batchDeleteStadiumPriceScheme,
    deleteLoading,
    copyStadiumPriceScheme,
    copyLoading,
  }
}

export function useStadiumPriceCalendarApi() {
  const {
    runAsync: getStadiumPriceCalendar,
    data: records = [],
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqStadiumPriceCalendar) => {
      const res = await ZoneStadium.getStadiumPriceCalendarApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { runAsync: setStadiumPriceCalendar, loading: confirmLoading } = useRequest(
    async (params: ZoneStadium.ReqSetStadiumPriceCalendar, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.setStadiumPriceCalendarApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  return {
    getStadiumPriceCalendar,
    records,
    loading,
    setStadiumPriceCalendar,
    confirmLoading,
  }
}

export function useStadiumList(projectId?: number) {
  const { run: getStadiumList, data: stadiumList = [] } = useRequest(
    async (params: { projectId: number }) => {
      const res = await ZoneStadium.getStadiumListApi(params)
      if (res.code === 200 && res.data) {
        return res.data.map((item) => ({
          label: item.venueName,
          value: item.venueId,
        }))
      }
      return []
    },
    { manual: true },
  )

  useEffect(() => {
    if (projectId) getStadiumList({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  return { getStadiumList, stadiumList }
}

export function useStadiumPriceSchemeList(venueId?: number) {
  const { run: getStadiumPriceSchemeList, data: schemeList = [] } = useRequest(
    async (params: ZoneStadium.ReqStadiumPriceSchemeList) => {
      const res = await ZoneStadium.getStadiumPriceSchemeListApi(params)
      if (res.code === 200 && res.data) {
        return res.data.map((item) => ({
          label: item.planName,
          value: item.planId,
          color: item.planColor,
        }))
      }
      return []
    },
    { manual: true },
  )

  useEffect(() => {
    if (!venueId) {
      return
    }
    getStadiumPriceSchemeList({ venueId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [venueId])

  return {
    getStadiumPriceSchemeList,
    schemeList,
  }
}

export function useOrderApi() {
  const {
    run: getOrderPage,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneStadium.ReqOrderPage) => {
      const res = await ZoneStadium.getOrderPageApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: getOrderStatistics, data: statistics = [] } = useRequest(
    async () => {
      const res = await ZoneStadium.getOrderStatisticsApi()
      const { code, data } = res
      if (code === 200 && data) {
        return [
          { label: '订单总额', value: data.totalAmount, count: data.totalNum },
          { label: '成功订单总额', value: data.successAmount, count: data.successNum },
          { label: '待支付订单总额', value: data.pendingAmount, count: data.pendingNum },
          { label: '已退款订单总额', value: data.refundAmount, count: data.refundNum },
          { label: '已取消订单总额', value: data.cancelAmount, count: data.cancelNum },
        ]
      }
      return [
        { label: '订单总额', value: '--', count: '--' },
        { label: '成功订单总额', value: '--', count: '--' },
        { label: '待支付订单总额', value: '--', count: '--' },
        { label: '已退款订单总额', value: '--', count: '--' },
        { label: '已取消订单总额', value: '--', count: '--' },
      ]
    },
    { manual: true },
  )

  const { run: getOrderCategory, data: orderCategory = [] } = useRequest(
    async () => {
      const res = await ZoneStadium.getOrderCategoryApi()
      if (res.code === 200 && res.data) {
        return res.data.map((item) => ({
          key: `${item.categoryId}`,
          tabKey: `${item.categoryId}`,
          label: item.categoryName,
        }))
      }
      return []
    },
    { manual: true },
  )

  const { run: getOrderDetail, data: orderDetail } = useRequest(
    async (params: { orderId: string }) => {
      const res = await ZoneStadium.getOrderDetailApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const orderFlows = useMemo(() => {
    if (!orderDetail?.orderFlows) {
      return []
    }
    return orderDetail.orderFlows.map((item) => ({
      title: item.flowName,
      description: (
        <div>
          <div>{dayjs(item.flowTime).format('YYYY/MM/DD HH:mm:ss')}</div>
          <div>{item.flowDesc}</div>
        </div>
      ),
    }))
  }, [orderDetail?.orderFlows])

  const detailRecords = useMemo(() => {
    if (!orderDetail?.timeAreas) {
      return []
    }
    return orderDetail.timeAreas.map((item) => ({
      orderTime: orderDetail.orderTime,
      areaName: item.areaName,
      timeInterval: item.timeInterval,
      timePrice: item.timePrice,
      count: 1,
      orderAmount: orderDetail.orderAmount,
      cashAmount: orderDetail.cashAmount,
      id: `${item.areaId}_${item.timeId}`,
      payStatus: orderDetail.payStatus,
    }))
  }, [orderDetail])

  const { run: exportOrderExcel, loading: exportLoading } = useRequest(
    async (params: ZoneStadium.ReqExportOrder) => {
      const res: any = await ZoneStadium.exportOrderExcelApi(params)
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  const { run: refundApproval, loading: approvalLoading } = useRequest(
    async (params: ZoneStadium.ReqRefundApproval, onSuccess?: VoidFunction) => {
      const res = await ZoneStadium.refundApprovalApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getOrderPage,
    total,
    records,
    loading,
    getOrderStatistics,
    statistics,
    getOrderCategory,
    orderCategory,
    getOrderDetail,
    orderDetail,
    orderFlows,
    detailRecords,
    exportOrderExcel,
    exportLoading,
    refundApproval,
    approvalLoading,
  }
}
