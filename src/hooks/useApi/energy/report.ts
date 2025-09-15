import { EnergyReport } from '@/api/energy'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useEnergyReportApi() {
  const {
    run: getEnergyConsumptionReport,
    data,
    loading,
  } = useRequest(
    async (params: EnergyReport.ReqEnergyConsumptionReport) => {
      if (!params.modelId) {
        return []
      }
      const res = await EnergyReport.getEnergyConsumptionReportApi(params)
      if (res.code === 200) {
        return res.data.map((item, index) => ({ ...item, key: index + 1 }))
      }
      return []
    },
    { manual: true },
  )

  return {
    getEnergyConsumptionReport,
    data,
    loading,
  }
}

export function useExceptionWorkOrderReportApi() {
  const { run: exportEnergyExceptionWorkOrder, loading: exportLoading } = useRequest(
    async (parmas: EnergyReport.ReqExportEnergyExceptionWorkOrder) => {
      const res = await (<any>EnergyReport.exportEnergyExceptionWorkOrderApi(parmas))
      if (res) {
        downloadExcel(res)
      }
    },
    { manual: true },
  )

  return { exportEnergyExceptionWorkOrder, exportLoading }
}
