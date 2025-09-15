import { StashWaitFor } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useStashWaitForMaterialStandard() {
  const [total, setTotal] = useState(0)
  const [standardMaterialPages, setStandardMaterialPages] = useState<
    StashWaitFor.ResStandardMaterialPages[]
  >([])
  const { run: getStandardMaterialPages, loading } = useRequest(
    async (params: StashWaitFor.ReqStandardMaterialPages & PageType) => {
      try {
        const res = await StashWaitFor.getStandardMaterialPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setStandardMaterialPages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [standardMaterialDetail, setStandardMaterialDetail] =
    useState<StashWaitFor.ResStandardMaterialDetail>()
  const getStandardMaterialDetail = useCallback(
    async (params: { materialId: number; projectId: number; status?: number }) => {
      try {
        const res = await StashWaitFor.getStandardMaterialDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setStandardMaterialDetail(data)
        }
      } catch (error) {}
    },
    [],
  )

  const exportStandardMaterial = useRequest(
    async (params: StashWaitFor.ReqStandardMaterialPages) => {
      try {
        const res = await (<any>StashWaitFor.exportStandardMaterialApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const supplementStandardMaterial = useRequest(
    async (params: StashWaitFor.ReqSupplementStandardMaterial, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.supplementStandardMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const batchSupplementStandardMaterial = useRequest(
    async (params: StashWaitFor.ReqBatchSupplementStandardMaterial, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.batchSupplementStandardMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const batchUpdateArrivalTime = useRequest(
    async (params: StashWaitFor.ReqBatchUpdateArrivalTime, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.batchUpdateArrivalTimeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    total,
    loading,
    standardMaterialPages,
    getStandardMaterialPages,
    standardMaterialDetail,
    getStandardMaterialDetail,
    exportStandardMaterial,
    supplementStandardMaterial,
    batchSupplementStandardMaterial,
    batchUpdateArrivalTime,
  }
}

export function useStashWaitForMaterialOutside() {
  const [total, setTotal] = useState(0)
  const [outsideMaterialPages, setOutsideMaterialPages] = useState<
    StashWaitFor.ResOutsideMaterialPages[]
  >([])

  const { run: getOutsideMaterialPages, loading } = useRequest(
    async (params: StashWaitFor.ReqStandardMaterialPages & PageType) => {
      try {
        const res = await StashWaitFor.getOutsideMaterialPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setOutsideMaterialPages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportOutsideMaterial = useRequest(
    async (params: StashWaitFor.ReqStandardMaterialPages) => {
      try {
        const res = await (<any>StashWaitFor.exportOutsideMaterialApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
   { manual: true }
  )

  const supplementOutsideMaterial = useRequest(
    async (params: StashWaitFor.ReqSupplementOutsideMaterial, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.supplementOutsideMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
   { manual: true }
  )

  const updateOutsideMaterialArrivalTime = useRequest(
    async (params: StashWaitFor.ReqUpdateOutsideMaterialArrivalTime, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.updateOutsideMaterialArrivalTimeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const batchSupplementOutsideMaterial = useRequest(
    async (params: StashWaitFor.ReqBatchSupplementOutsideMaterial, onSuccess?: VoidFunction) => {
      try {
        const res = await StashWaitFor.batchSupplementOutsideMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const batchUpdateOutsideMaterialArrivalTime = useRequest(
    async (
      params: StashWaitFor.ReqBatchUpdateOutsideMaterialArrivalTime,
      onSuccess?: VoidFunction,
    ) => {
      try {
        const res = await StashWaitFor.batchUpdateOutsideMaterialArrivalTimeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    getOutsideMaterialPages,
    total,
    loading,
    outsideMaterialPages,
    exportOutsideMaterial,
    supplementOutsideMaterial,
    updateOutsideMaterialArrivalTime,
    batchSupplementOutsideMaterial,
    batchUpdateOutsideMaterialArrivalTime,
  }
}
