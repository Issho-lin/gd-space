/*
 * @Author: linqibin
 * @Date: 2022-04-21 18:35:31
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-16 14:38:15
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const reconcileDeviceList = (data: any) => {
  const deviceList: any[] = []
  function loop(list: any) {
    if (!list?.length) {
      return
    }
    for (const item of list) {
      if (item.devId) {
        deviceList.push({
          ...item,
          children: null,
        })
      }
      if (Array.isArray(item.children) && item.children.length > 0) {
        loop(item.children)
      }
    }
  }
  loop(data)
  return deviceList
}

export const buildTreeData: any = (data: any[]) => {
  return data?.map((item) => {
    const children = item.devices
      ?.map((dev: any) => ({
        space: dev.deviceName,
        ...dev,
      }))
      .concat(item.child || [])
    const key = item.devId || item.projectId || item.spaceId
    return {
      title: item.space,
      value: key,
      key,
      children: buildTreeData(children) || null,
      isLeaf: !!item.devId,
      ...item,
    }
  })
}
