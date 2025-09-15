import { ZoneMap } from '@/api/zone'
import { useUserStore } from '@store/user'
import { useRequest } from 'ahooks'

export function useMapApi() {
  const imagePath = useUserStore((state) => state.imagePath)
  const {
    run: getMapPages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMap.ReqMapPage) => {
      const res = await ZoneMap.getMapPagesApi(params)
      if (res.code === 200) {
        return {
          total: res.data.total,
          records: res.data.records.map((item) => ({ ...item, imagePath })),
        }
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )
  const { run: addMap, loading: addLoading } = useRequest(
    async (params: ZoneMap.ReqAddMap, onSuccess?: VoidFunction) => {
      const res = await ZoneMap.addMapApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateMap, loading: updateLoading } = useRequest(
    async (params: ZoneMap.ReqUpdateMap, onSuccess?: VoidFunction) => {
      const res = await ZoneMap.updateMapApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteMap } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMap.deleteMapApi(params)
      return Promise.resolve(res.code)
    },
    { manual: true },
  )
  return {
    getMapPages,
    total,
    records,
    loading,
    addMap,
    addLoading,
    updateMap,
    updateLoading,
    deleteMap,
  }
}
