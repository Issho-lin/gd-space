import { QualityConfig } from '@/api/facility'
import { useCallback, useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
/** 基础配置 基础配置 */
export function useQualityCfgBaseApi() {
  const [config, setConfig] = useState<QualityConfig.ResConfig>()
  const fetchConfigApi = useCallback(async () => {
    try {
      const res = await QualityConfig.getConfigApi()
      const { code, data } = res
      if (code === 200) {
        setConfig(data)
      }
    } catch (error) {}
  }, [])
  const fetchEditConfigApi = useRequest(
    async (params: QualityConfig.ReqEditConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.editConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const [total, setTotal] = useState<number>(0)
  const [checkTaskPage, SetCheckTaskPage] = useState<QualityConfig.ResCheckTaskPages[]>([])
  const { run: fetchCheckTaskPagesApi, loading: checkTaskLoading } = useRequest(
    async (params: QualityConfig.ReqCheckTaskPages) => {
      try {
        const res = await QualityConfig.getCheckTask(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          SetCheckTaskPage(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const fetchEditCheckTaskApi = useRequest(
    async (params: QualityConfig.ReqEditCheckTaskPages, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.editCheckTask(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const fetchDeleteCheckTaskApi = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.deleteCheckTask(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    config,
    checkTaskPage,
    checkTaskLoading,
    fetchConfigApi,
    fetchEditConfigApi,
    fetchEditCheckTaskApi,
    fetchCheckTaskPagesApi,
    fetchDeleteCheckTaskApi,
  }
}
/** 基础配置 专业类别 */
export function useQualityMajorApi() {
  const [majorClassifyTree, setMajorClassifyTree] = useState<QualityConfig.ResMajorClassifyTree[]>(
    [],
  )
  const { run: getMajorClassifyTree, loading } = useRequest(
    async (params: QualityConfig.ReqMajorClassifyTree) => {
      try {
        const res = await QualityConfig.getMajorClassifyTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          setMajorClassifyTree(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const addMajorClassify = useRequest(
    async (params: QualityConfig.ReqAddMajorClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.addMajorClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const editMajorClassify = useRequest(
    async (params: QualityConfig.ReqEditMajorClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.editMajorClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteMajorClassify = useCallback(
    async (params: QualityConfig.ReqDeleteMajorClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.deleteMajorClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const exportMajorClassify = useRequest(
    async () => {
      try {
        const res: any = await QualityConfig.ExportMajorClassifyApi()
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const importTemplateMajorClassify = useCallback(async () => {
    try {
      const res: any = await QualityConfig.importTemplateMajorClassifyApi()
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  return {
    loading,
    majorClassifyTree,
    getMajorClassifyTree,
    deleteMajorClassify,
    addMajorClassify,
    editMajorClassify,
    exportMajorClassify,
    importTemplateMajorClassify,
  }
}
/** 基础配置 问题分类 */
export function useQualityQuestionApi() {
  const [questionClassifyTree, setQuestionClassifyTree] = useState<
    QualityConfig.ResQuestionClassifyTree[]
  >([])
  const { run: getQuestionClassifyTree, loading } = useRequest(
    async (params: QualityConfig.ReqQuestionClassifyTree) => {
      try {
        const res = await QualityConfig.getQuestionClassifyTreeApi(params)
        const { code, data } = res
        if (code === 200) {
          setQuestionClassifyTree(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const addQuestionClassify = useRequest(
    async (params: QualityConfig.ReqAddQuestionClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.addQuestionClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const editQuestionClassify = useRequest(
    async (params: QualityConfig.ReqEditQuestionClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.editQuestionClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const deleteQuestionClassify = useCallback(
    async (params: QualityConfig.ReqDeleteQuestionClassify, onSuccess?: VoidFunction) => {
      try {
        const res = await QualityConfig.deleteQuestionClassifyApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  const exportQuestionClassify = useRequest(
    async () => {
      try {
        const res: any = await QualityConfig.ExportQuestionClassifyApi()
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  const importTemplateQuestionClassify = useCallback(async () => {
    try {
      const res: any = await QualityConfig.importTemplateQuestionClassifyApi()
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  return {
    loading,
    questionClassifyTree,
    getQuestionClassifyTree,
    deleteQuestionClassify,
    addQuestionClassify,
    editQuestionClassify,
    exportQuestionClassify,
    importTemplateQuestionClassify,
  }
}
