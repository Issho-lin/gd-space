/*
 * @Author: linqibin
 * @Date: 2022-04-26 18:57:45
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-27 16:14:35
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
/*
 * @Author: linqibin
 * @Date: 2022-01-04 18:44:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-25 19:16:23
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'

export const columns = [
  {
    key: 'DataItemName',
    title: '数据名称',
    ellipsis: true,
  },
  {
    key: 'CollectData',
    title: '数据值',
    ellipsis: true,
  },
  {
    key: 'Rangs',
    title: '标准值范围',
  },
  {
    key: 'CollectTime',
    title: '采集时间',
  },
]

export const treeData = [
  {
    title: '给排水',
    key: '0-0',
    icon: <Icon name="document" size={16} />,
    children: [
      {
        title: '2栋水泵房',
        key: '0-0-0',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-0-0-0',
          },
          {
            title: '测试压力表',
            key: '0-0-0-1',
          },
          {
            title: '测试压力表2',
            key: '0-0-0-2',
          },
        ],
      },
      {
        title: '3栋水泵房',
        key: '0-0-1',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-0-1-0',
          },
        ],
      },
      {
        title: '4栋水泵房',
        key: '0-0-2',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-0-2-0',
          },
          {
            title: '测试压力表2',
            key: '0-0-2-1',
          },
        ],
      },
    ],
  },
  {
    title: '供配电',
    key: '0-1',
    icon: <Icon name="document" size={16} />,
    children: [
      {
        title: '2栋水泵房',
        key: '0-1-0',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-1-0-0',
          },
          {
            title: '测试压力表',
            key: '0-1-0-1',
          },
          {
            title: '测试压力表2',
            key: '0-1-0-2',
          },
        ],
      },
      {
        title: '3栋水泵房',
        key: '0-1-1',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-1-1-0',
          },
        ],
      },
      {
        title: '4栋水泵房',
        key: '0-1-2',
        icon: <Icon name="pump" size={16} />,
        children: [
          {
            title: '98水表',
            key: '0-1-2-0',
          },
          {
            title: '测试压力表2',
            key: '0-1-2-1',
          },
        ],
      },
    ],
  },
]

export const reconcileFirstNode = (data: any) => {
  let expandedKeys: any[] = []
  let selectedKeys: any[] = []
  let node: any
  function loop(res: any) {
    if (!res) {
      return null
    }
    if (Array.isArray(res.children) && res.children.length > 0) {
      expandedKeys = [...expandedKeys, res.key]
      loop(res.children[0])
    } else {
      selectedKeys = [res.key]
      node = res
    }
  }
  loop(data)
  return {
    selectedKeys,
    expandedKeys,
    node,
  }
}

export const buildTreeData: any = (data: any[], paramName?: string, level = 1, isLast = false) => {
  return data?.map((item, index) => {
    if (item.paramName) {
      // eslint-disable-next-line no-param-reassign
      paramName = item.paramName
    }
    const key = item.paramId
      ? `param-${item.paramId}`
      : item.deviceTypeId
      ? `type-${item.deviceTypeId}`
      : item.deviceId
    return {
      title: item.paramName || item.deviceTypeName || item.deviceName,
      value: key,
      key,
      paramName,
      children:
        buildTreeData(
          item.subclassList?.length > 0 ? item.subclassList : item.childPlatformDevice,
          paramName,
          level + 1,
          index === data.length - 1 && level !== 1,
        ) || null,
      isLeaf: !!item.deviceId,
      icon: item.paramId ? (
        <Icon name="document" size={16} />
      ) : item.deviceTypeId ? (
        <Icon name="pump" size={16} />
      ) : null,
      projectId: item.projectId,
      className: isLast ? `last-group-${level} level-${level}` : `level-${level}`,
    }
  })
}
