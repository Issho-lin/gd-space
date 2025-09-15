import { ReportFormWorkOrder } from '@/api/facility'
import { useCallback, useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
/**维修报表API */
export function useReportFormWorkOrderApi() {
  const [reportForm, setReportForm] = useState<ReportFormWorkOrder.ResWorkOrderForm[]>([])
  /**查询工单报表 */
  const { run: fetchWorkOrderReportApi, loading: workOrderLoading } = useRequest(async (parmas: ReportFormWorkOrder.workOrderForm) => {
    try {
      const res: any = await ReportFormWorkOrder.fetchWorkOrderReportApi(parmas)
      const { code, data } = res
      if (code === 200) {
        setReportForm(data)
      }
    } catch (error) {}
  }, { manual: true })
  /**导出工单报表 */
  const fetchWorkOrderReportExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderReportExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const [repairStaff, setRepairStaff] = useState<ReportFormWorkOrder.ResRepairStaff[]>([])
  /**查询维修人员列表 */
  const fetchRepairStaffListApi = useCallback(async () => {
    try {
      const res: any = await ReportFormWorkOrder.fetchRepairStaffListApi()
      const { code, data } = res
      if (code === 200) setRepairStaff(data)
    } catch (error) {}
  }, [])
  const [total, setTotal] = useState(0)
  const [subReportForm, setSubReportForm] = useState([])
  /**查询维修工单子表 */
  const { run: fetchWorkOrderRepairChildApi, loading: subLoading } = useRequest(
    async (params: ReportFormWorkOrder.workOrderChildRepairForm) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderRepairChildApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setSubReportForm(data.records)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /**导出维修工单子表 */
  const fetchWorkOrderRepairChildExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderRepairExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderRepairChildExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /**查询工单人员执行情况报表 */
  const [staffReportForm, setStaffReportForm] = useState<
    ReportFormWorkOrder.ResStaffWorkOrderForm[]
  >([])
  const { run: fetchWorkStaffReportApi, loading: staffLoading } = useRequest(async (params: ReportFormWorkOrder.workOrderForm) => {
    try {
      const res: any = await ReportFormWorkOrder.fetchWorkStaffReportApi(params)
      const { code, data } = res
      if (code === 200) {
        setStaffReportForm(data)
      }
    } catch (error) {}
  }, { manual: true })
  /**导出工单人员执行情况报表 */
  const fetchWorkStaffReportExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkStaffReportExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    workOrderLoading,
    reportForm,
    repairStaff,
    subReportForm,
    subLoading,
    staffReportForm,
    fetchWorkStaffReportApi,
    staffLoading,
    fetchRepairStaffListApi,
    fetchWorkOrderReportApi,
    fetchWorkOrderReportExportApi,
    fetchWorkOrderRepairChildApi,
    fetchWorkOrderRepairChildExportApi,
    fetchWorkStaffReportExportApi,
  }
}
/**告警报表API */
export function useAlarmReportFormWorkOrderApi() {
  // 告警工单
  const [alarmForm, setAlarmForm] = useState<ReportFormWorkOrder.ResWorkOrderAlarmForm[]>([])
  const { run: fetchWorkOrderAlarmApi, loading: alarmLoading } = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmForm) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmApi(params)
        const { code, data } = res
        if (code === 200) setAlarmForm(data)
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchWorkOrderAlarmExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmFormExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 告警工单人员
  const [alarmStaff, setAlaemStaff] = useState<ReportFormWorkOrder.ResAlarmStaff[]>([])
  const fetchAlarmStaffListApi = useCallback(async (params?: ReportFormWorkOrder.alarmStaff) => {
    try {
      const res: any = await ReportFormWorkOrder.fetchAlarmStaffListApi(params)
      const { code, data } = res
      if (code === 200) setAlaemStaff(data)
    } catch (error) {}
  }, [])
  const [alarmStaffForm, setAlaemStaffForm] = useState<
    ReportFormWorkOrder.ResworkOrderAlarmStaffForm[]
  >([])
  const { run: fetchWorkOrderAlarmStaffApi, loading: alarmStaffLoading } = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmStaffForm) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmStaffApi(params)
        const { code, data } = res
        if (code === 200) setAlaemStaffForm(data)
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchWorkOrderAlarmStaffExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmStaffFormExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 告警工单子表
  const [total, setTotal] = useState(0)
  const [alarmChildForm, setAlarmChildForm] = useState<
    ReportFormWorkOrder.ResworkOrderChildAlarmForm[]
  >([])
  const { run: fetchWorkOrderAlarmChildApi, loading: alarmChildLoading } = useRequest(
    async (params: ReportFormWorkOrder.workOrderChildAlarmForm) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmChildApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setAlarmChildForm(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchWorkOrderAlarmChildExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderChildAlarmFormExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmChildExportApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  // 告警工单人员子表
  const [alarmStaffChildForm, setAlarmStaffChildForm] = useState<
    ReportFormWorkOrder.ResWorkOrderAlarmStaffChildForm[]
  >([])
  const { run: fetchWorkOrderAlarmStaffChildFormApi, loading: alarmStaffChildLoading } = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmStaffChildForm) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmStaffChildFormApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setAlarmStaffChildForm(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  const fetchWorkOrderAlarmStaffChildFormExportApi = useRequest(
    async (params: ReportFormWorkOrder.workOrderAlarmStaffChildFormExport) => {
      try {
        const res: any = await ReportFormWorkOrder.fetchWorkOrderAlarmStaffChildFormExportApi(
          params,
        )
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    alarmForm,
    alarmLoading,
    alarmStaff,
    alarmStaffForm,
    alarmStaffLoading,
    alarmChildForm,
    alarmChildLoading,
    alarmStaffChildForm,
    alarmStaffChildLoading,
    fetchWorkOrderAlarmStaffChildFormApi,
    fetchWorkOrderAlarmStaffChildFormExportApi,
    fetchWorkOrderAlarmChildExportApi,
    fetchWorkOrderAlarmChildApi,
    fetchWorkOrderAlarmStaffApi,
    fetchWorkOrderAlarmStaffExportApi,
    fetchAlarmStaffListApi,
    fetchWorkOrderAlarmApi,
    fetchWorkOrderAlarmExportApi,
  }
}
