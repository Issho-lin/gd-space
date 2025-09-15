import { ProjectIoc } from '@/api/setting'
import { useRequest } from 'ahooks'
import { useEffect } from 'react'

export function useProjectIocApi() {
  const {
    run: getProjectIocConfigPages,
    data: { total = 0, data: records = [] } = {},
    loading,
  } = useRequest(
    async (params: ProjectIoc.ReqProjectIocConfig) => {
      const res = await ProjectIoc.getProjectIocConfigPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )
  const { runAsync: saveProjectIocConfig, loading: saveLoading } = useRequest(
    async (params: ProjectIoc.ReqSaveProjectIocConfig) => {
      const res = await ProjectIoc.saveProjectIocConfigApi(params)
      if (res.code === 200) {
        return Promise.resolve(200)
      }
      return Promise.reject(new Error())
    },
    { manual: true },
  )

  const { runAsync: updateProjectIocConfig, loading: updateLoading } = useRequest(
    async (params: ProjectIoc.ReqSaveProjectIocConfig) => {
      const res = await ProjectIoc.updateProjectIocConfigApi(params)
      if (res.code === 200) {
        return Promise.resolve(200)
      }
      return Promise.reject(new Error())
    },
    { manual: true },
  )

  return {
    getProjectIocConfigPages,
    total,
    records,
    loading,
    saveProjectIocConfig,
    saveLoading,
    updateProjectIocConfig,
    updateLoading,
  }
}

export function useProjectBg(data: ProjectIoc.ReqProjectIocBg) {
  const { run: getProjectIocBg, data: { picType, iocUrl } = {} } = useRequest(
    async (params: ProjectIoc.ReqProjectIocBg) => {
      const res = await ProjectIoc.getProjectIocBgApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { picType: 3, iocUrl: '' }
    },
    { manual: true },
  )

  useEffect(() => {
    if (data.projectId && data.iocType) {
      getProjectIocBg(data)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.projectId, data.iocType])

  return {
    getProjectIocBg,
    picType,
    iocUrl,
  }
}
