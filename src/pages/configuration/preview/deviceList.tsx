/*
 * @Author: linqibin
 * @Date: 2024-07-15 15:41:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-15 16:07:40
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tree } from 'antd'
import styles from './deviceList.module.less'
import { useEffect, useMemo, useState } from 'react'
import { useApi } from '@hooks'
import { useParams } from 'react-router-dom'

interface IProps {
  onChange?: (item: any) => void
}

const DeviceList: React.FC<IProps> = ({ onChange }) => {
  const { useConfigurationApi } = useApi('Configuration')
  const { getRcdevicePages, rcdeviceList } = useConfigurationApi()

  const data = useMemo<(typeof rcdeviceList)[0]>(() => {
    return history.state.usr
  }, [])

  useEffect(() => {
    console.log(data)
  }, [data])

  useEffect(() => {
    if (!data?.productCategoryId) {
      return
    }
    getRcdevicePages({
      pageNum: 1,
      pageSize: 10000,
      productCategoryId: data.productCategoryId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.productCategoryId])

  const treeData = useMemo(() => {
    if (!data) {
      return []
    }
    return [
      {
        title: data.productCategoryName,
        key: data.productCategoryId,
        dataType: 'productCategory',
        children: rcdeviceList.map((item) => ({
          title: item.name,
          key: `${item.id}`,
          thumb: item.thumb,
          className: 'level_2',
        })),
      },
    ]
  }, [data, rcdeviceList])

  const [expandedKeys, setExpandedKeys] = useState<number[]>([])
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const handleSelect = (ids: any, info: any) => {
    if (!ids.length) {
      return
    }
    const { node } = info
    if (node.dataType === 'productCategory') {
      setExpandedKeys((keys) => {
        if (keys.includes(node.key)) {
          return keys.filter((k) => k !== node.key)
        }
        return [...keys, node.key]
      })
      return
    }
    setSelectedKeys(ids)
    const current = rcdeviceList.find((item) => `${item.id}` === node.key)
    onChange?.(current)
  }

  useEffect(() => {
    if (!data) {
      return
    }
    setExpandedKeys([data.productCategoryId])
  }, [data])

  const { id } = useParams<{ id: string }>()

  useEffect(() => {
    if (id) {
      setSelectedKeys([id])
    }
  }, [id])

  useEffect(() => {
    if (!id) {
      return
    }
    const current = rcdeviceList.find((item) => `${item.id}` === id)
    onChange?.(current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, rcdeviceList])

  return (
    <Tree
      className={styles.tree}
      treeData={treeData}
      selectedKeys={selectedKeys}
      onSelect={handleSelect}
      expandedKeys={expandedKeys}
      onExpand={setExpandedKeys as any}
    />
  )
}
export default DeviceList
