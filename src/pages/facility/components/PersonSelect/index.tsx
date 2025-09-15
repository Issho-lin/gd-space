/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 08:44:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Icon, Modal } from '@/components'
import { Checkbox, Col, Empty, Input, Row, Space, Spin } from 'antd'
import Tree from './orgTree'
import styles from './index.module.less'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import cx from 'classnames'
// import { uniqWith, isEqual } from 'lodash'
import uniqWith from 'lodash/uniqWith'
import isEqual from 'lodash/isEqual'
import VirtualList from 'rc-virtual-list'

export type CheckedList = {
  key: string
  id: number
  name: string
  type: 'employee' | 'role'
  code?: string
  _id?: number
}

interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onSubmit?: (data: any[]) => void
  selectedList?: CheckedList[]
  forceRender?: boolean
  canRole?: boolean
  withPost?: boolean
  userIdFileName?: 'userId' | 'employeeId'
  title?: string
  children?: React.ReactNode
  confirmLoading?: boolean
}

const PersonSelect: React.FC<IP> = ({
  visible,
  onCancel,
  onSubmit,
  selectedList,
  forceRender = true,
  withPost = true,
  userIdFileName = 'employeeId',
  title = '选择人员',
  children,
  confirmLoading,
  canRole = true,
}) => {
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
      key: `employee_${item[userIdFileName]}`,
      id: item[userIdFileName],
      name: item.employeeName,
      type: 'employee',
      code: item.employeeCode,
      _id: 0,
    }))
  }, [staffList, userIdFileName])

  // //角色数据
  // const { useAccountApi } = useApi('Account')
  // const { fetchAccountRoles, accountRoles } = useAccountApi()

  const {
    Post: { usePostListApi },
  } = useApi('Facility')
  const { fetchPostList, postList } = usePostListApi()

  useEffect(() => {
    fetchPostList()
  }, [fetchPostList])

  const roleList = useMemo<CheckedList[]>(() => {
    return postList.map((item) => ({
      key: `role_${item.value}`,
      id: item.value,
      name: item.label,
      type: 'role',
      code: item.code || item.value,
      _id: 0,
    }))
  }, [postList])

  const [checkedList, setCheckedList] = useState<CheckedList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const onCheck = (e: CheckboxChangeEvent, item: CheckedList) => {
    if (e.target.checked) {
      setCheckedList((list) => [...list, item])
    } else {
      setCheckedList((list) => list.filter((li) => li.key !== item.key))
    }
  }

  // 取消选择
  const onClose = (item: CheckedList) => {
    setCheckedList((list) => list.filter((li) => li.key !== item.key))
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
    return checkedList.map((item) => item.key)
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
      open={visible}
      onCancel={onCancel}
      width={1020}
      title={title}
      onOk={onOk}
      forceRender={forceRender}
      confirmLoading={confirmLoading}
    >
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
                  项目/人员
                </div>
                {canRole && (
                  <div
                    className={cx(styles.item, dimensionality === 2 ? styles.active : '')}
                    onClick={() => setDimensionality(2)}
                  >
                    岗位
                  </div>
                )}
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
                <VirtualList
                  itemKey="key"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={showEmployeeList}
                >
                  {(item) => {
                    return (
                      <Row key={item.key}>
                        <Checkbox
                          value={item.key}
                          onChange={(e) => onCheck(e, item)}
                          checked={checkedKeys.includes(item.key)}
                          style={{ lineHeight: '36px', height: '36px' }}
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
              <span>选择岗位</span>
              <a onClick={() => onCheckAll('role')}>全选</a>
            </div>
            <Input.Search
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              style={{ width: 'calc(100% - 40px)', margin: '20px 20px 0' }}
            />
            <div className={styles['check-body']}>
              {showRoleList?.length ? (
                <VirtualList
                  itemKey="key"
                  itemHeight={36}
                  height={innerHeight * 0.6 - 220 + 52}
                  data={showRoleList}
                >
                  {(item) => (
                    <Row key={item.key}>
                      <Checkbox
                        value={item.key}
                        onChange={(e) => onCheck(e, item)}
                        checked={checkedKeys.includes(item.key)}
                        style={{ lineHeight: '36px', height: '36px' }}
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
                        <Space>
                          <Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />
                          {item.name}
                        </Space>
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
      {children}
    </Modal>
  )
}
export default PersonSelect
