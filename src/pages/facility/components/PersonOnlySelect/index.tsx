/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:26
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 15:33:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Icon, Modal } from '@/components'
import { Checkbox, Col, Empty, Input, Row, Spin } from 'antd'
import Tree from './orgTree'
import styles from './index.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import cx from 'classnames'
import VirtualList from 'rc-virtual-list'

export type CheckedList = {
  key: number
  id: number
  name: string
  code: string
  mobile: string
}

interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onSubmit?: (data: any[]) => void
  selectedList?: CheckedList[]
  forceRender?: boolean
}

const PersonOnlySelect: React.FC<IP> = ({
  visible,
  onCancel,
  onSubmit,
  selectedList,
  forceRender = true,
}) => {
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
      key: item.employeeId,
      id: item.employeeId,
      name: item.employeeName,
      code: item.employeeCode,
      orgName: item.orgName,
      mobile: item.mobile,
    }))
  }, [staffList])

  const [checkedList, setCheckedList] = useState<CheckedList[]>([])

  useEffect(() => {
    if (!selectedList) {
      return
    }
    setCheckedList(selectedList)
  }, [selectedList])

  const onCheck = (e: CheckboxChangeEvent, item: CheckedList) => {
    if (e.target.checked) {
      setCheckedList([item])
    } else {
      setCheckedList([])
    }
  }

  // 取消选择
  const onClose = () => {
    setCheckedList([])
  }
  // 清空
  const onClear = () => {
    setCheckedList([])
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

  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      width={1020}
      title="选择人员"
      onOk={onOk}
      forceRender={forceRender}
    >
      <div className={styles.main}>
        {
          <div className={styles.select}>
            <div className={styles.dimensionality}>
              <div className={styles.top}>选择维度</div>
              <div className={styles.content}>
                <div className={cx(styles.item)}>项目/人员</div>
              </div>
            </div>
          </div>
        }
        <Row className={styles.box}>
          <Col span={8}>
            <div className={styles.title}>选择组</div>
            <Tree onChange={onChangeOrg} />
          </Col>
          <Col span={8}>
            <div className={styles.title}>
              <span>选择人员</span>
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
          <Col span={8}>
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
                          onClick={() => onClose()}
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
export default PersonOnlySelect
