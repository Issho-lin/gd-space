import { AppVersion } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAppVersionApi() {
  const [total, setTotal] = useState(0)
  const [versionList, setVersionList] = useState<AppVersion.ResAppVersion[]>([])
  const { run: getAppVersionPages, loading } = useRequest(async (params: PageType) => {
    try {
      const res = await AppVersion.getAppVersionPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setVersionList(data.records)
      }
    } catch (error) {}
  }, { manual: true })

  const addAppVersion = useRequest(
    async (params: AppVersion.ReqAddAppVersion, onSuccess?: VoidFunction) => {
      try {
        const res = await AppVersion.addAppVersionApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const updateAppVersion = useRequest(
    async (params: AppVersion.ReqUpdateAppVersion, onSuccess?: VoidFunction) => {
      try {
        const res = await AppVersion.updateAppVersionApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteAppVersion = useCallback(
    async (params: AppVersion.ReqDeleteAppVersion, onSuccess?: VoidFunction) => {
      try {
        const res = await AppVersion.deleteAppVersionApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const uploadAppPackage = useCallback(
    async (params: AppVersion.ReqUploadAppPackage, onSuccess?: VoidFunction) => {
      try {
        const res = await AppVersion.uploadAppPackageApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const releaseAppVersion = useCallback(
    async (params: AppVersion.ReqReleaseAppVersion, onSuccess?: VoidFunction) => {
      try {
        const res = await AppVersion.releaseAppVersionApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    versionList,
    getAppVersionPages,
    addAppVersion,
    updateAppVersion,
    deleteAppVersion,
    uploadAppPackage,
    releaseAppVersion,
    loading
  }
}
