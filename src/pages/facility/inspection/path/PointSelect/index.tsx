/*
 * @Author: linqibins
 * @Date: 2023-06-16 08:44:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 08:46:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Icon, Modal, Select } from '@/components'
import { Checkbox, Col, Empty, Input, Row, Spin } from 'antd'
import Tree from './orgTree'
import styles from './index.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import cx from 'classnames'
// import { uniqWith, isEqual } from 'lodash'
import uniqWith from 'lodash/uniqWith'
import isEqual from 'lodash/isEqual'
import VirtualList from 'rc-virtual-list'

export type CheckedPointList = {
  pointId: number
  pointCode: string
  pointName: string
  pointType: number
  key: string
  id?: number
  name: string
  classificationId?: number
  _id?: number
  orderNum?: number
}
interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onSubmit?: (data: any[]) => void
  selectedList?: CheckedPointList[]
  forceRender?: boolean
  withPost?: boolean
  userIdFileName?: 'userId' | 'employeeId'
}

const PersonSelect: React.FC<IP> = ({
  visible,
  onCancel,
  onSubmit,
  selectedList,
  forceRender = true,
  withPost = true,
}) => {
  const [dimensionality, setDimensionality] = useState(1)

  const [searchVal, setSearchVal] = useState<string>()
  const [classificationId, setClassificationId] = useState<number>()

  const [projectId, setProjectId] = useState<number>()
  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!projectOptions.length) return
    setProjectId(projectOptions[0].value)
  }, [projectOptions])
  // 设备房
  const { useFetchDeviceRoomApi } = useApi('Common')
  const { deviceRoomOptions, fetchDeviceRoomOptions } = useFetchDeviceRoomApi()
  const {
    AssetLedger: { useAssetLedgerApi },
  } = useApi('Facility')
  const { getAssetLedgerPage, ledgerPages } = useAssetLedgerApi()

  const [isLoading, setIsLoading] = useState(false)

  const onChangeOrg = useCallback(
    async (value: number) => {
      if (!projectId) return
      setIsLoading(true)
      if (dimensionality === 1) {
        setClassificationId(value)
        await getAssetLedgerPage({
          classificationId: `${value}`,
          auditStatus: 2,
          pageNum: 1,
          pageSize: 1000,
          projectId,
        })
      }
      if (dimensionality === 2) {
        await fetchDeviceRoomOptions({ projectId })
      }
      setIsLoading(false)
    },
    [fetchDeviceRoomOptions, dimensionality, getAssetLedgerPage, projectId],
  )
  const pointRoomList = useMemo(() => {
    return deviceRoomOptions.map((item) => ({
      pointId: item.key,
      pointCode: item.code,
      pointName: item.label,
      pointType: 2,
      key: item.key + '_' + 2,
      id: item.key,
      name: item.label,
    }))
  }, [deviceRoomOptions])
  const pointLedgetList = useMemo(() => {
    return ledgerPages.map((item) => ({
      pointId: item.id,
      pointCode: item.deviceNumber,
      pointName: item.deviceName,
      classificationId,
      pointType: 1,
      key: item.id + '_' + 1,
      id: item.id,
      name: item.deviceName,
    }))
  }, [ledgerPages, classificationId])

  const [checkedList, setCheckedList] = useState<CheckedPointList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const onCheck = (e: CheckboxChangeEvent, item: CheckedPointList) => {
    if (e.target.checked) {
      setCheckedList((list) => [...list, item])
    } else {
      setCheckedList((list) => list.filter((li) => li.key !== item.key))
    }
  }

  // 取消选择
  const onClose = (item: CheckedPointList) => {
    setCheckedList((list) => list.filter((li) => li.key !== item.key))
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
  }
  // 全选
  const onCheckAll = (type: CheckedPointList['pointType']) => {
    if (type === 1) {
      setCheckedList((list) => uniqWith([...list, ...pointLedgetList], isEqual))
    } else {
      setCheckedList((list) => uniqWith([...list, ...pointRoomList], isEqual))
    }
  }

  const onOk = () => {
    onSubmit?.(checkedList)
  }

  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => item.key)
  }, [checkedList])

  const showPointRoomList = useMemo(() => {
    if (!searchVal) {
      return pointRoomList
    }
    return pointRoomList.filter((item) => item.pointName.includes(searchVal || ''))
  }, [pointRoomList, searchVal])
  const showPointLedgetList = useMemo(() => {
    if (!searchVal) {
      return pointLedgetList
    }
    return pointLedgetList.filter((item) => item.pointName.includes(searchVal || ''))
  }, [pointLedgetList, searchVal])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={1020}
      title="选择巡检点"
      onOk={onOk}
      forceRender={forceRender}
    >
      <Row style={{ marginBottom: '12px' }}>
        <Select
          placeholder="请选择项目"
          options={projectOptions}
          onSelect={setProjectId}
          value={projectId}
          style={{ width: 220 }}
        />
      </Row>
      <div className={styles.main}>
        {withPost && (
          <div className={styles.select}>
            <div className={styles.dimensionality}>
              <div className={styles.top}>选择维度</div>
              <div className={styles.content}>
                <div
                  className={cx(styles.item, dimensionality === 1 ? styles.active : '')}
                  onClick={() => setDimensionality(1)}
                >
                  设备/台账
                </div>
                <div
                  className={cx(styles.item, dimensionality === 2 ? styles.active : '')}
                  onClick={() => setDimensionality(2)}
                >
                  空间/设备房
                </div>
              </div>
            </div>
          </div>
        )}
        <Row className={styles.box}>
          <Col span={8} style={{ display: dimensionality === 1 ? 'block' : 'none' }}>
            <div className={styles.title}>选择组</div>
            <Tree onChange={onChangeOrg} />
          </Col>
          <Col span={8} style={{ display: dimensionality === 1 ? 'block' : 'none' }}>
            <div className={styles.title}>
              <span>选择空间</span>
              <a onClick={() => onCheckAll(1)}>全选</a>
            </div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              {showPointLedgetList?.length ? (
                <VirtualList
                  itemKey="key"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={showPointLedgetList}
                >
                  {(item) => {
                    return (
                      <Row key={item.key} style={{ lineHeight: '36px' }}>
                        <Checkbox
                          value={item.key}
                          onChange={(e) => onCheck(e, item)}
                          checked={checkedKeys.includes(item.key)}
                        >
                          {item.name}
                        </Checkbox>
                      </Row>
                    )
                  }}
                </VirtualList>
              ) : (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
              )}
            </div>
          </Col>
          <Col span={12} style={{ display: dimensionality === 2 ? 'block' : 'none' }}>
            <div className={styles.title}>
              <span>选择设备</span>
              <a onClick={() => onCheckAll(2)}>全选</a>
            </div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              {showPointRoomList?.length ? (
                <VirtualList
                  itemKey="key"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={showPointRoomList}
                >
                  {(item) => (
                    <Row key={item.key} style={{ lineHeight: '36px' }}>
                      <Checkbox
                        value={item.key}
                        onChange={(e) => onCheck(e, item)}
                        checked={checkedKeys.includes(item.key)}
                      >
                        {item.name}
                      </Checkbox>
                    </Row>
                  )}
                </VirtualList>
              ) : (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
              )}
            </div>
          </Col>
          <Col span={dimensionality === 1 ? 8 : 12}>
            <div className={styles.title}>
              <span>已选（{checkedList.length}）</span>
              <a onClick={onClear}>清空</a>
            </div>
            <div className={styles['checked-body']}>
              {checkedList?.length ? (
                <VirtualList
                  data={checkedList}
                  itemKey="key"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 104}
                >
                  {(item) => (
                    <Row key={item.key}>
                      <div className={styles['checked-item']}>
                        {item.name}
                        <Icon
                          name="close-circle-fill"
                          color="#c0c4cc"
                          className={styles['close-icon']}
                          onClick={() => onClose(item)}
                        />
                      </div>
                    </Row>
                  )}
                </VirtualList>
              ) : (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
              )}
            </div>
          </Col>
        </Row>
        {isLoading && (
          <div className={styles.loading}>
            <Spin />
          </div>
        )}
      </div>
    </Modal>
  )
}
export default PersonSelect
