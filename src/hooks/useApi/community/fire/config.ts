/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:34:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 16:59:14
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useMemo, useState } from 'react'
import { FireConfig } from '@/api/community'
import { useRequest } from 'ahooks'
import { message } from 'antd'

export function useFireConfigApi() {
  /**
   * 项目列表
   */
  const [total, setTotal] = useState(0)
  const [projectList, setProjectList] = useState<FireConfig.FireProjectType[]>([])
  const { run: fetchFireProjectList, loading } = useRequest(
    async (params: PageType) => {
      try {
        const res = await FireConfig.fetchFireProjectListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setProjectList(data.data)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  /**
   * 添加项目配置
   */
  const { run: dispatchAddFireProject, loading: addLoading } = useRequest(
    async (params: FireConfig.AddProjectParams, onSuccess?: () => void) => {
      try {
        const res = await FireConfig.addFireProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  /**
   * 编辑/删除项目配置
   */
  const { run: dispatchUpdateFireProject, loading: updateLoading } = useRequest(
    async (params: FireConfig.UpdateProjectParams, onSuccess?: () => void) => {
      try {
        const res = await FireConfig.updateFireProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          message.success(params.deleteFlag === 1 ? '删除成功' : res.message)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    total,
    projectList,
    fetchFireProjectList,
    dispatchAddFireProject,
    dispatchUpdateFireProject,
    loading,
    addLoading,
    updateLoading,
  }
}

export function useFireProjectApi() {
  /**
   * 消防项目下拉列表
   */
  const [fireProjectOpt, setFireProjectOpt] = useState<OptionsType[]>([])
  const fetchFireProjectOpt = useCallback(async () => {
    try {
      const res = await FireConfig.fetchFireProjectOptApi()
      const { code, data } = res
      if (code === 200) {
        setFireProjectOpt(
          data.map((item) => ({
            label: item.projectName,
            value: item.projectId,
          })),
        )
      }
    } catch (err) {}
  }, [])
  return {
    fireProjectOpt,
    fetchFireProjectOpt,
  }
}

export function useFireSupplierApi() {
  /**
   * 消防厂商列表
   */
  const [supplierList, setSupplierList] = useState<FireConfig.FireSupplierType[]>([])
  const supplierOpt = useMemo(() => {
    return supplierList.map((item) => ({
      label: item.supplierName,
      value: item.supplierId,
      code: item.supplierCode,
    }))
  }, [supplierList])
  const fetchFireSupplier = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await FireConfig.fetchFireSupplierApi(params)
      const { code, data } = res
      if (code === 200) {
        setSupplierList(data)
      }
    } catch (err) {}
  }, [])
  return {
    supplierList,
    supplierOpt,
    fetchFireSupplier,
  }
}
