/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 08:45:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Icon, Modal } from '@/components'
import { Checkbox, Col, Empty, Input, Row, Spin } from 'antd'
import Tree from './tree'
import styles from './person.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import cx from 'classnames'
// import { uniqWith, isEqual } from 'lodash'
import uniqWith from 'lodash/uniqWith'
import isEqual from 'lodash/isEqual'

export type CheckedList = {
  id: number
  name: string
  type: 'employee' | 'role'
  code: string
  _id: number
}

interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onSubmit?: (data: any[]) => void
  selectedList?: CheckedList[]
}

const PersonSelect: React.FC<IP> = ({ visible, onCancel, onSubmit, selectedList }) => {
  const [dimensionality, setDimensionality] = useState(1)

  const [searchVal, setSearchVal] = useState<string>()

  //员工数据
  const { useStaffWithUserList } = useApi('Staff')
  const { fetchStaffList, staffList } = useStaffWithUserList()
  const [isLoading, setIsLoading] = useState(false)

  const onChangeOrg = useCallback(
    async (value: number) => {
      setIsLoading(true)
      await fetchStaffList({ employeeOrg: value, pageSize: 100000 })
      setIsLoading(false)
    },
    [fetchStaffList],
  )

  const employeeList = useMemo<CheckedList[]>(() => {
    return staffList.map((item) => ({
      id: item.employeeId,
      name: item.employeeName,
      type: 'employee',
      code: item.employeeCode,
      _id: 0,
    }))
  }, [staffList])

  //角色数据
  const { useAccountApi } = useApi('Account')
  const { fetchAccountRoles, accountRoles } = useAccountApi()

  useEffect(() => {
    fetchAccountRoles()
  }, [fetchAccountRoles])

  const roleList = useMemo<CheckedList[]>(() => {
    return accountRoles.map((item) => ({
      id: item.value,
      name: item.label,
      type: 'role',
      code: item.code,
      _id: 0,
    }))
  }, [accountRoles])

  const [checkedList, setCheckedList] = useState<CheckedList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const onCheck = (e: CheckboxChangeEvent, item: any) => {
    console.log(e, item)
    if (e.target.checked) {
      setCheckedList((list) => [...list, item])
    } else {
      setCheckedList((list) =>
        list.filter((key) => !(key.id === item.id && key.type === item.type)),
      )
    }
  }

  // 取消选择
  const onClose = (item: CheckedList) => {
    setCheckedList((list) => list.filter((key) => !(key.id === item.id && key.type === item.type)))
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
  }
  // 全选
  const onCheckAll = (type: CheckedList['type']) => {
    if (type === 'employee') {
      setCheckedList((list) => uniqWith([...list, ...employeeList], isEqual))
    } else {
      setCheckedList((list) => uniqWith([...list, ...roleList], isEqual))
    }
  }

  const onOk = () => {
    onSubmit?.(checkedList)
  }

  const checkedKeys = useMemo(() => {
    return checkedList.map((item) => `${item.type}-${item.id}`)
  }, [checkedList])

  const showEmployeeList = useMemo(() => {
    if (!searchVal) {
      return employeeList
    }
    return employeeList.filter((item) => item.name.includes(searchVal || ''))
  }, [employeeList, searchVal])

  const showRoleList = useMemo(() => {
    if (!searchVal) {
      return roleList
    }
    return roleList.filter((item) => item.name.includes(searchVal || ''))
  }, [roleList, searchVal])

  return (
    <Modal
      visible={visible}
      forceRender={false}
      onCancel={onCancel}
      width={1020}
      title="选择通知对象"
      onOk={onOk}
    >
      <div className={styles.main}>
        <div className={styles.select}>
          <div className={styles.dimensionality}>
            <div className={styles.top}>选择维度</div>
            <div className={styles.content}>
              <div
                className={cx(styles.item, dimensionality === 1 ? styles.active : '')}
                onClick={() => setDimensionality(1)}
              >
                项目/人员
              </div>
              <div
                className={cx(styles.item, dimensionality === 2 ? styles.active : '')}
                onClick={() => setDimensionality(2)}
              >
                角色
              </div>
            </div>
          </div>
        </div>
        <Row className={styles.box}>
          <Col span={8} style={{ display: dimensionality === 1 ? 'block' : 'none' }}>
            <div className={styles.title}>选择组</div>
            <Tree onChange={onChangeOrg} />
          </Col>
          <Col span={8} style={{ display: dimensionality === 1 ? 'block' : 'none' }}>
            <div className={styles.title}>
              <span>选择人员</span>
              <a onClick={() => onCheckAll('employee')}>全选</a>
            </div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              {showEmployeeList?.length ? (
                <Checkbox.Group value={checkedKeys}>
                  <Row>
                    {showEmployeeList.map((item) => (
                      <Col span={24} key={item.id} style={{ lineHeight: '36px' }}>
                        <Checkbox
                          value={`${item.type}-${item.id}`}
                          onChange={(e) => onCheck(e, item)}
                        >
                          {item.name}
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
          <Col span={12} style={{ display: dimensionality === 2 ? 'block' : 'none' }}>
            <div className={styles.title}>
              <span>选择角色</span>
              <a onClick={() => onCheckAll('role')}>全选</a>
            </div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              {showRoleList?.length ? (
                <Checkbox.Group value={checkedKeys}>
                  {showRoleList.map((item) => (
                    <Row key={item.id} style={{ lineHeight: '36px' }}>
                      <Checkbox
                        value={`${item.type}-${item.id}`}
                        onChange={(e) => onCheck(e, item)}
                      >
                        {item.name}
                      </Checkbox>
                    </Row>
                  ))}
                </Checkbox.Group>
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
                checkedList.map((item) => (
                  <Row key={`${item.type}-${item.id}`}>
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
                ))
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
