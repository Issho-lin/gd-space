/*
 * @Author: linqibin
 * @Date: 2023-08-11 18:06:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:55:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashConsuming } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useStashConsumingApi() {
  const [total, setTotal] = useState(0)
  const [empReqPages, setEmpReqPages] = useState<StashConsuming.ResEmpReqPages[]>([])

  const { run: getEmpReqPages, loading } = useRequest(async (params: StashConsuming.ReqEmpReqPages) => {
    try {
      const res = await StashConsuming.getEmpReqPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setEmpReqPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  const [empReqDetail, setEmpReqDetail] = useState<StashConsuming.ResEmpReqPages>()

  const { run: getEmpReqDetail, loading: detLoading } = useRequest(async (params: { userId: number }) => {
    try {
      const res = await StashConsuming.getEmpReqDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmpReqDetail({
          ...data,
          borrowList: data.borrowList.map((item, index) => ({
            ...item,
            index: index + 1,
          })),
          requisitionList: data.requisitionList.map((item, index) => ({
            ...item,
            index: index + 1,
          })),
        })
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    loading,
    empReqPages,
    getEmpReqPages,
    empReqDetail,
    detLoading,
    getEmpReqDetail,
  }
}
