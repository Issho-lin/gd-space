/*
 * @Author: linqibin
 * @Date: 2022-08-17 10:21:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-17 10:27:04
 * @Description: 页面跳转鉴权
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import { cloneElement, useCallback } from 'react'

type P = {
  resCode: string
  url: string
}

const withLinkAuth =
  (node: React.ReactElement) =>
  ({ resCode, url, ...rest }: P & JSX.IntrinsicAttributes) => {
    const navigate = useNavigate()
    const { useCheckMenuAuthApi } = useApi('Common')
    const { checkMenuAuth } = useCheckMenuAuthApi()
    const onClick = useCallback(async () => {
      const res = await checkMenuAuth({
        resCode,
      })
      if (res) {
        navigate(url)
      }
    }, [checkMenuAuth, navigate, resCode, url])
    return <>{cloneElement(node, { ...rest, onClick })}</>
  }
export default withLinkAuth
