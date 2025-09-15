import { ZoneEnterprise } from '@/api/zone'
import { useRequest } from 'ahooks'

export function useEnterpriseApi() {
  const {
    run: getEnterprisePages,
    runAsync: getEnterprisePagesAsync,
    data: { records = [], total = 0 } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: ZoneEnterprise.ReqEnterprisePages) => {
      const res = await ZoneEnterprise.getEnterprisePagesApi(params)
      console.log(res)
      if (res.code === 200) {
        return res.data
      }
      return { records: [], total: 0 }
    },
    { manual: true },
  )

  const { run: addEnterprise, loading: addLoading } = useRequest(
    async (params: ZoneEnterprise.ReqAddEnterprise, onSuccess?: VoidFunction) => {
      const res = await ZoneEnterprise.addEnterpriseApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateEnterprise, loading: updateLoading } = useRequest(
    async (params: ZoneEnterprise.ReqUpdateEnterprise, onSuccess?: VoidFunction) => {
      const res = await ZoneEnterprise.updateEnterpriseApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteEnterprise } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneEnterprise.deleteEnterpriseApi(params)
      return Promise.resolve(res.code)
    },
    { manual: true },
  )
  return {
    getEnterprisePages,
    getEnterprisePagesAsync,
    records,
    total,
    pageLoading,
    addEnterprise,
    addLoading,
    updateEnterprise,
    updateLoading,
    deleteEnterprise,
  }
}

export function useEnterpriseList() {
  const { run: getEnterpriseList, data: enterpriseList } = useRequest(
    async (params?: { projectId: number }) => {
      const res = await ZoneEnterprise.getEnterpriseListApi(params)
      if (res.code) {
        return res.data.map((item) => ({
          label: item.enterpriseName,
          value: item.id,
          extra: item,
        }))
      }
      return []
    },
    { manual: true },
  )

  return { getEnterpriseList, enterpriseList }
}
