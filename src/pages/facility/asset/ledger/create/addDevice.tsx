/*
 * @Author: linqibin
 * @Date: 2023-06-08 10:06:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 16:43:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Modal } from '@/components'
import { Checkbox, Col, Empty, Row } from 'antd'
import type { CategoryValue } from './tree'
import Tree from './tree'
import styles from './addDevice.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { arrUnique } from '@/utils/array'
import type { ResDevice } from '@/api/facility/asset/ledger'
import { useParams } from 'react-router-dom'

interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onSubmit?: (data: ResDevice[]) => void
  selectedKeys?: number[]
}

const AddDevice: React.FC<IP> = ({ visible, onCancel, projectId, onSubmit, selectedKeys }) => {
  const { operate } = useParams<{ operate: string }>()
  const {
    query: { id: deviceLedgerId },
  } = useLocation<{ id: number }>()

  const {
    AssetLedger: { useAssetDeviceApi },
  } = useApi('Facility')
  const { getDeviceByCategoryAndProject, deviceList } = useAssetDeviceApi()

  const onChangeCategory = useCallback(
    (value: CategoryValue) => {
      console.log(value)
      if (!projectId) {
        return
      }
      const params = `${operate}` === '2' && !!deviceLedgerId ? { deviceLedgerId } : {}
      getDeviceByCategoryAndProject({
        categoryId: value.categoryId,
        subCategoryId: value.subCategoryId,
        projectId,
        ...params,
      })
    },
    [deviceLedgerId, getDeviceByCategoryAndProject, operate, projectId],
  )

  const [checkedKeys, setCheckedKeys] = useState<number[]>([])

  useEffect(() => {
    if (!selectedKeys) {
      return
    }
    setCheckedKeys(selectedKeys)
  }, [selectedKeys])

  const onCheck = (e: CheckboxChangeEvent) => {
    console.log(e)
    if (e.target.checked) {
      setCheckedKeys((keys) => [...keys, e.target.value])
    } else {
      setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
    }
  }

  // 取消选择
  const onClose = (id: number) => {
    setCheckedKeys((keys) => keys.filter((key) => key !== id))
  }
  // 清空
  const onClear = () => {
    setCheckedKeys([])
  }
  // 全选
  const onCheckAll = () => {
    setCheckedKeys((keys) => [...keys, ...(deviceList?.map((item) => item.id) || [])])
  }

  const [allList, setAllList] = useState<typeof deviceList>([])

  useEffect(() => {
    setAllList((pre) => {
      return arrUnique([...pre, ...deviceList], 'id')
    })
  }, [deviceList])

  const checkedList = useMemo(() => {
    if (!allList?.length) {
      return []
    }
    return allList.filter((item) => checkedKeys.includes(item.id))
  }, [allList, checkedKeys])

  const onOk = () => {
    onSubmit?.(checkedList)
  }

  return (
    <Modal open={visible} onCancel={onCancel} width={960} title="关联物联设备" onOk={onOk}>
      <Row className={styles.box}>
        <Col span={8}>
          <div className={styles.title}>选择产品类型</div>
          <Tree visible={visible} onChange={onChangeCategory} />
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>选择设备</span>
            <a onClick={onCheckAll}>全选</a>
          </div>
          <div className={styles['check-body']}>
            {deviceList?.length ? (
              <Checkbox.Group value={checkedKeys}>
                {deviceList.map((item) => (
                  <Row key={item.id} style={{ lineHeight: '36px' }}>
                    <Checkbox value={item.id} onChange={onCheck}>
                      {item.deviceName}
                    </Checkbox>
                  </Row>
                ))}
              </Checkbox.Group>
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>已选（{checkedList.length}）</span>
            <a onClick={onClear}>清空</a>
          </div>
          <div className={styles['checked-body']}>
            {checkedList?.length ? (
              checkedList.map((item) => (
                <Row key={item.id}>
                  <div className={styles['checked-item']}>
                    {item.deviceName}
                    <Icon
                      name="close-circle-fill"
                      color="#c0c4cc"
                      className={styles['close-icon']}
                      onClick={() => onClose(item.id)}
                    />
                  </div>
                </Row>
              ))
            ) : (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
            )}
          </div>
        </Col>
      </Row>
    </Modal>
  )
}
export default AddDevice
