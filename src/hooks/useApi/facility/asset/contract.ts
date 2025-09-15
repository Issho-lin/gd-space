import { AssetContract } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useAssetContractApi() {
  const [contractPage, setContractPage] = useState<AssetContract.ResContractPage[]>([])
  const [total, setTotal] = useState(0)
  const { run: getContractPage, loading } = useRequest(
    async (params: AssetContract.ReqContractPage & PageType) => {
      try {
        const res = await AssetContract.getContractPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setContractPage(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const dispatchMessageConfig = useRequest(
    async (params: AssetContract.ReqMsgConfig, onSucess?: VoidFunction) => {
      try {
        const res = await AssetContract.messageConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSucess?.()
          return true
        }
        return false
      } catch (error) {
        return false
      }
    },
    { manual: true }
  )

  const exportContract = useRequest(async (params: AssetContract.ReqContractPage) => {
    try {
      const res = await (<any>AssetContract.exportContractApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    contractPage,
    total,
    loading,
    getContractPage,
    dispatchMessageConfig,
    exportContract,
  }
}
