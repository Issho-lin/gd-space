import { Loading, Modal, Select } from '@/components'
import { RightCircleOutlined } from '@ant-design/icons'
import { Checkbox, Col, Divider, Empty, Input, Row, Tag } from 'antd'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'
import VirtualList from 'rc-virtual-list'
import { chunk } from 'lodash-es'
import styles from './add.module.less'

export type ValueType = {
  employeeId: number
  employeeName: string
  employeeCode: string
}
interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
  onConfirm?: (value: ValueType[]) => void
  confirmLoading?: boolean
}

const AddPerson: React.FC<IP> = ({ visible, onCancel, onConfirm, projectId, confirmLoading }) => {
  const {
    Post: { usePostListApi, useEmployeeApi },
  } = useApi('Facility')
  const { fetchPostList, postList } = usePostListApi()

  const { fetchEmployeeList, employeeList, fetchEmployeeRelUser, employeeLoading, employeeRelLoading } = useEmployeeApi()

  const userList = useMemo(() => {
    return employeeList.map((item) => ({
      userId: item.value,
      userName: item.label,
      userCode: item.code,
    }))
  }, [employeeList])

  useEffect(() => {
    fetchPostList()
  }, [fetchPostList])

  const [inputValue, setInputValue] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()
  const [postId, setPostId] = useState<number>()

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (!postId) {
      fetchEmployeeRelUser({ searchKey })
    } else {
      fetchEmployeeList({
        searchKey,
        postId,
        projectId,
        type: 'scheduling_manage',
      })
    }
  }, [fetchEmployeeList, fetchEmployeeRelUser, postId, projectId, searchKey])

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const [checkedKeys, setCheckedKeys] = useState<number[]>([])

  const onCheckAllChange = useCallback(
    ({ target }: CheckboxChangeEvent) => {
      const { checked } = target
      if (checked) {
        setCheckedKeys(userList.map((item) => item.userId))
      } else {
        setCheckedKeys([])
      }
    },
    [userList],
  )

  useEffect(() => {
    setIndeterminate(!!checkedKeys?.length && checkedKeys.length < userList.length)
    setCheckAll(checkedKeys?.length === userList.length)
  }, [checkedKeys.length, userList.length])

  // 选择用户
  const onCheck = (e: CheckboxChangeEvent) => {
    if (e.target.checked) {
      setCheckedKeys((keys) => [...keys, e.target.value])
    } else {
      setCheckedKeys((keys) => keys.filter((key) => key !== e.target.value))
    }
  }

  const [confirmKeys, setConfirmKeys] = useState<number[]>([])

  const onTransfer = () => {
    setConfirmKeys(checkedKeys)
  }

  const checkableList = useMemo(() => {
    return chunk(
      userList.filter((item) => !confirmKeys.includes(item.userId)),
      3,
    ).map((item, index) => ({
      key: index,
      list: item,
    }))
  }, [confirmKeys, userList])

  const confirmList = useMemo(() => {
    return userList.filter((item) => confirmKeys.includes(item.userId))
  }, [confirmKeys, userList])

  const showConfirmList = useMemo(() => {
    return chunk(confirmList, 3).map((item, index) => ({
      key: index,
      list: item,
    }))
  }, [confirmList])

  const onClose = (id: number) => {
    setConfirmKeys((keys) => keys.filter((key) => key !== id))
  }

  const onClear = () => {
    setConfirmKeys([])
  }

  useEffect(() => {
    if (!visible) {
      setInputValue(undefined)
      setSearchKey(undefined)
      setPostId(undefined)
      setCheckedKeys([])
      setConfirmKeys([])
    }
  }, [visible])

  const onOk = () => {
    const values = confirmList.map((item) => ({
      employeeId: item.userId,
      employeeName: item.userName,
      employeeCode: item.userCode,
    }))
    onConfirm?.(values as ValueType[])
  }
  return (
    <Modal title="选择人员" open={visible} onCancel={onCancel} width={860} onOk={onOk} confirmLoading={confirmLoading}>
      <Row>
        <Col span={11}>
          <Row justify="space-between" style={{ padding: '0 10px' }}>
            <Input.Search
              placeholder="请输入姓名/工号"
              style={{ width: 165 }}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onSearch={setSearchKey}
            />
            <Select
              placeholder="请选择岗位角色"
              options={postList}
              style={{ width: 165 }}
              allowClear
              value={postId}
              onChange={setPostId}
            />
          </Row>
          {userList.length > 0 && (
            <div className={styles['check-list']} style={{ marginTop: 10, padding: '0 10px' }}>
              <Checkbox
                indeterminate={indeterminate}
                checked={checkAll}
                onChange={onCheckAllChange}
                style={{ fontWeight: 600 }}
              >
                全选
              </Checkbox>
              {checkableList.length > 0 ? (
                <VirtualList height={300} itemKey="key" itemHeight={22} data={checkableList}>
                  {(item) => (
                    <div className={styles.userItem}>
                      <Row key={item.key}>
                        {item.list.map((li) => (
                          <Col key={li.userId} span={8}>
                            <Checkbox
                              checked={checkedKeys.includes(li.userId)}
                              value={li.userId}
                              onChange={onCheck}
                            >
                              <p className={styles.userName} title={li.userName}>
                                {li.userName}
                              </p>
                            </Checkbox>
                          </Col>
                        ))}
                      </Row>
                    </div>
                  )}
                </VirtualList>
              ) : (
                <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: 'auto' }} />
              )}
            </div>
          )}
          <Loading show={employeeLoading || employeeRelLoading}/>
        </Col>
        <Col span={2} style={{ textAlign: 'center', position: 'relative' }}>
          <Divider type="vertical" style={{ height: '100%' }} />
          <RightCircleOutlined className={styles['transfer-icon']} onClick={onTransfer} />
        </Col>
        <Col span={11}>
          <Row justify="space-between" style={{ padding: '0 10px', height: 32, marginBottom: 42 }}>
            已选（{confirmList.length}）<a onClick={onClear}>清空</a>
          </Row>
          {showConfirmList.length > 0 ? (
            <VirtualList height={300} itemKey="key" itemHeight={22} data={showConfirmList}>
              {(item) => (
                <Row key={item.key}>
                  {item.list.map((li) => (
                    <Col key={li.userId}>
                      <Tag
                        closable
                        onClose={() => onClose(li.userId)}
                        style={{ fontSize: 14, padding: '2px 12px', marginBottom: 6 }}
                      >
                        {li.userName}
                      </Tag>
                    </Col>
                  ))}
                </Row>
              )}
            </VirtualList>
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: 'auto' }} />
          )}
        </Col>
      </Row>
    </Modal>
  )
}
export default AddPerson
