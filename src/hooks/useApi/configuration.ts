import { Configuration } from '@api'
import { useRequest } from 'ahooks'

export function useConfigurationApi() {
  const {
    run: getAllProductSubCategory,
    data: productSubCategoryList,
    loading: productSubCategoryLoading,
  } = useRequest(
    async () => {
      const res = await Configuration.getAllProductSubCategoryApi()
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const {
    run: getRcdevicePages,
    data: { total: rcdeviceTotal = 0, data: rcdeviceList = [] } = {},
    loading: rcdeviceLoading,
  } = useRequest(
    async (params: Configuration.ReqRcdevicePages) => {
      const res = await Configuration.getRcdevicePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  return {
    getAllProductSubCategory,
    productSubCategoryList,
    productSubCategoryLoading,
    getRcdevicePages,
    rcdeviceList,
    rcdeviceTotal,
    rcdeviceLoading,
  }
}
