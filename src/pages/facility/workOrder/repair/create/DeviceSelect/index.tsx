/*
 * @Author: linqibin
 * @Date: 2023-06-08 10:06:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 08:47:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Modal, Search } from '@/components'
import { Checkbox, Col, Empty, Row } from 'antd'
import type { CategoryValue } from './category'
import CategoryTree from './category'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
// import { uniqWith, isEqual } from 'lodash'
import uniqWith from 'lodash/uniqWith'
import isEqual from 'lodash/isEqual'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import type { ResAssetLedgerList } from '@/api/facility/asset/ledger'
import styles from './index.module.less'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: ResAssetLedgerList[]) => void
  selectedList?: ResAssetLedgerList[]
  multiple?: boolean
  projectId?: number
}

const AddDevice: React.FC<IP> = ({
  visible,
  onCancel,
  onSubmit,
  selectedList,
  multiple,
  projectId,
}) => {
  const {
    AssetLedger: { useAssetLedgerList },
  } = useApi('Facility')
  const { getAssetLedgerList, assetLedgerList } = useAssetLedgerList()

  const onChangeCategory = useCallback(
    (value: CategoryValue) => {
      if (!projectId) {
        return
      }
      getAssetLedgerList({
        projectId,
        classificationId: value.classificationId,
      })
    },
    [getAssetLedgerList, projectId],
  )

  useEffect(() => {
    if (!projectId) {
      return
    }
    getAssetLedgerList({
      projectId,
    })
  }, [getAssetLedgerList, projectId])

  const [checkedList, setCheckedList] = useState<ResAssetLedgerList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const onCheck = (e: CheckboxChangeEvent, item: ResAssetLedgerList) => {
    console.log(e)
    if (multiple) {
      if (e.target.checked) {
        setCheckedList((list) => [...list, item])
      } else {
        setCheckedList((list) => list.filter((li) => li.id !== item.id))
      }
    } else {
      if (e.target.checked) {
        setCheckedList([item])
      } else {
        setCheckedList([])
      }
    }
  }

  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => item.id)
  }, [checkedList])

  // 取消选择
  const onClose = (id: number) => {
    if (multiple) {
      setCheckedList((list) => list.filter((item) => item.id !== id))
    } else {
      setCheckedList([])
    }
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
  }
  // 全选
  const onCheckAll = () => {
    setCheckedList((list) => uniqWith([...list, ...assetLedgerList], isEqual))
  }

  const onOk = () => {
    onSubmit?.(checkedList)
  }

  const [searchVal, setSearchVal] = useState<string>()

  const showDeviceList = useMemo(() => {
    if (!searchVal) {
      return assetLedgerList
    }
    return assetLedgerList.filter((item) => item.deviceName.includes(searchVal))
  }, [assetLedgerList, searchVal])

  return (
    <Modal visible={visible} onCancel={onCancel} width={960} title="选择关联设备" onOk={onOk}>
      <Row className={styles.box}>
        <Col span={8}>
          <div className={styles.title}>选择产品类型</div>
          <CategoryTree visible={visible} onChange={onChangeCategory} />
        </Col>
        <Col span={8}>
          <div className={styles.title}>
            <span>选择设备</span>
            {multiple && <a onClick={onCheckAll}>全选</a>}
          </div>
          <Search
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="输入关键字搜索"
            style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
          />
          <div className={styles['check-body']}>
            {showDeviceList?.length ? (
              <Checkbox.Group value={checkedKeys}>
                <Row>
                  {showDeviceList.map((item) => (
                    <Col span={24} key={item.id} style={{ lineHeight: '36px' }}>
                      <Checkbox value={item.id} onChange={(e) => onCheck(e, item)}>
                        {item.deviceName}
                      </Checkbox>
                    </Col>
                  ))}
                </Row>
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
