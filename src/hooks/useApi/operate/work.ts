/*
 * @Author: liuyue
 * @Date: 2023-04-23 11:31:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:13:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Work } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useWorkTypeApi() {
  const [total, setTotal] = useState(0)
  const [workTypeList, setWorkTypeList] = useState<any[]>([])

  const { run: fetchWorkTypeList, loading } = useRequest(async (params: Work.workTypePageParams) => {
    try {
      const res: any = await Work.fetchWorkTypePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setWorkTypeList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  const { run: saveWorkType, loading: confirmLoading } = useRequest(async (params: Work.saveWorkTypeParams, sucess: () => void) => {
    try {
      const res: any = await Work.saveWorkTypeApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, { manual: true })

  const deleteWorkType = useCallback(async (params: { id: number }, sucess: () => void) => {
    try {
      const res: any = await Work.deleteWorkTypeApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, [])

  return {
    total,
    workTypeList,
    fetchWorkTypeList,
    saveWorkType,
    deleteWorkType,
    loading,
    confirmLoading
  }
}

export function useWorkOrderOptApi() {
  /** 工单类型 */
  const [workOrderTypeOpt, setWorkOrderTypeOpt] = useState<OptionsType[]>([])
  /** 获取工单类型 */
  const fetchWorkOrderTypeOpt = useCallback(async (params: { businessType: 1 | 2 }) => {
    try {
      const res = await Work.fetchWorkOrderTypeOptApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderTypeOpt(
          data.map((item) => ({
            value: item.typeCode,
            label: item.typeName,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])
  /** 工单模板 */
  const [workOrderTemplateOpt, setWorkOrderTemplateOpt] = useState<OptionsType[]>([])
  const [workOrderTemplateList, setWorkOrderTemplateList] = useState<Work.WorkOrderTemp[]>([])
  /** 获取工单模板 */
  const fetchWorkOrderTemplateOpt = useCallback(async (params: Work.WorkOrderTempParams) => {
    try {
      const res = await Work.fetchWorkOrderTemplateOptApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderTemplateList(data)
        setWorkOrderTemplateOpt(
          data.map((item) => ({
            value: item.id,
            label: item.tempName,
            extra: item,
          })),
        )
      }
    } catch (error) {}
  }, [])

  return {
    workOrderTypeOpt,
    fetchWorkOrderTypeOpt,
    workOrderTemplateOpt,
    workOrderTemplateList,
    fetchWorkOrderTemplateOpt,
  }
}

export function useWorkOrderTemplateApi() {
  const [total, setTotal] = useState(0)
  const [workOrderTemplateList, setWorkOrderTemplateList] = useState<any[]>([])

  const [workTemplateOption, setWorkTemplateOption] = useState<OptionsType[]>([])
  const [sceneParameterList, setSceneParameterList] = useState([])

  const [messageSceneParameterList, setMessageSceneParameterList] = useState([])
  const { run: fetchWorkOrderTemplateList, loading } = useRequest(async (params: Work.workOrderTemplateParams) => {
    try {
      const res: any = await Work.fetchWorkOrderTemplatePageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setWorkOrderTemplateList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  const saveWorkOrderTemplate = useRequest(
    async (params: Work.saveWorkOrderTemplateParams, sucess: () => void) => {
      try {
        const res: any = await Work.saveWorkOrderTemplateApi(params)
        const { code } = res
        if (code === 200) {
          sucess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteWorkOrderTemplate = useCallback(
    async (params: { id: string }, sucess: () => void) => {
      try {
        const res: any = await Work.deleteWorkOrderTemplateApi(params)
        const { code } = res
        if (code === 200) {
          sucess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const fetchWorkTemplateOption = useCallback(async (params: { businessType: number }) => {
    try {
      const res: any = await Work.fetchWorkTemplateOptionApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkTemplateOption(
          data.map((item: any) => {
            return {
              label: item.typeName,
              value: item.id,
            }
          }),
        )
      }
    } catch (error) {}
  }, [])

  const { run: fetchSceneParameterList, loading: paramLoading } = useRequest(async () => {
    try {
      const res: any = await Work.fetchSceneParameterListApi()
      const { code, data } = res
      if (code === 200) {
        const ary: any = []

        data.forEach((item: any) => {
          ary.push({
            name: item.paramName,
            code: item.paramCode,
          })
        })
        setSceneParameterList(ary)

        setMessageSceneParameterList(
          data.map((item: any) => {
            return {
              label: item.paramName,
              value: item.paramCode,
            }
          }),
        )
      }
    } catch (error) {}
  }, { manual: true })
  const [originWorkOrderTemplateOpt, setOriginWorkOrderTemplateOpt] = useState<
    { label: string; value: string; key: number; des: string }[]
  >([])
  /** 获取所有类型工单模板 */
  const fetchWorkOrderTemplateAll = useCallback(async (params: { businessType: 1 | 2 }) => {
    try {
      const res = await Work.fetchWorkOrderTemplateAllApi(params)
      const { code, data } = res
      if (code === 200) {
        setOriginWorkOrderTemplateOpt(
          data.map((item) => ({
            label: item.tempName,
            value: item.tempContent,
            key: item.id,
            des: item.tempDescription,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    total,
    loading,
    workOrderTemplateList,
    fetchWorkOrderTemplateList,
    saveWorkOrderTemplate,
    deleteWorkOrderTemplate,
    workTemplateOption,
    fetchWorkTemplateOption,
    sceneParameterList,
    paramLoading,
    messageSceneParameterList,
    fetchSceneParameterList,
    fetchWorkOrderTemplateAll,
    originWorkOrderTemplateOpt,
  }
}

//工单列表
export function useWorkOrderApi() {
  const [total, setTotal] = useState(0)
  const [workOrderList, setWorkOrderList] = useState<any[]>([])
  const [workOrderDetail, setWorkOrderDetail] = useState<any>({})

  // 分页查询
  const fetchWorkOrderList = useCallback(async (params: Work.workOrderParams) => {
    try {
      const res: any = await Work.fetchWorkOrderPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setWorkOrderList(data.data)
      }
    } catch (error) {}
  }, [])

  // 删除工单
  const deleteWorkOrder = useCallback(async (params: { id: string }, sucess: () => void) => {
    try {
      const res: any = await Work.deleteWorkOrderApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, [])

  // 查看工单详情
  const fetchWorkOrderDetail = useCallback(async (params: { id: string }) => {
    try {
      const res: any = await Work.fetchWorkOrderDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkOrderDetail(data)
      }
    } catch (error) {}
  }, [])

  // 工单处理
  const handleWorkOrder = useCallback(
    async (params: Work.handleWorkOrderParams, sucess: () => void) => {
      try {
        const res: any = await Work.handleWorkOrderApi(params)
        const { code } = res
        if (code === 200) {
          sucess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    total,
    workOrderList,
    workOrderDetail,
    fetchWorkOrderList,
    deleteWorkOrder,
    fetchWorkOrderDetail,
    handleWorkOrder,
  }
}
