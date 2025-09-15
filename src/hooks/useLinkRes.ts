/*
 * @Author: linqibin
 * @Date: 2024-03-20 17:49:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-28 17:18:39
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResMenuType } from '@/api/common'
import { useUserResStore } from '@store/user'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'

export const getAllModuleUrl = (menu: ResMenuType[], arr: ResMenuType[] = []) => {
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].resUrl) {
      arr.push(menu[i])
    }
    if (menu[i].children?.length) {
      getAllModuleUrl(menu[i].children as ResMenuType[], arr)
    }
  }
  return arr
}

export default function useLinkRes({ hasBi }: { hasBi?: boolean }) {
  const { resMenu } = useUserResStore()

  const navigate = useNavigate()

  const onLink = (data?: ResMenuType[]) => {
    const allMenuWithUrl = getAllModuleUrl(data ?? resMenu)
    console.log(data, allMenuWithUrl)
    if (!allMenuWithUrl.length) {
      message.info('您当前账号未开通相关权限，请联系管理员')
      return
    }
    // IOC > IBMS > 设备设施
    if (hasBi) {
      const bi = allMenuWithUrl.find((item) => item.resCode?.startsWith('bi.'))
      if (bi) {
        navigate(bi.resUrl)
        return
      }
    }
    const ibms = allMenuWithUrl.find(
      (item) => item.resCode === 'community' || item.resCode === 'facility',
    )
    if (ibms) {
      navigate(ibms.resUrl)
      return
    }
    if (!allMenuWithUrl[0]?.resUrl) {
      return
    }
    // 其他的有啥跳啥
    if (allMenuWithUrl[0].resUrl.startsWith('http')) {
      window.open(allMenuWithUrl[0].resUrl)
    } else {
      navigate(allMenuWithUrl[0].resUrl)
    }
  }

  return { onLink }
}
