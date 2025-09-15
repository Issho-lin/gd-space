/*
 * @Author: linqibin
 * @Date: 2024-10-11 09:23:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-11 14:20:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@components'
import { Form, Input, Row } from 'antd'
import { staffColumns } from '../const'
import { useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import { useParams } from 'react-router-dom'

interface IProps {
  visible: boolean
  onCancel: VoidFunction
  onFinished?: (keys: any[]) => void
  confirmLoading?: boolean
}

const AddModal: React.FC<IProps> = ({ visible, onCancel, onFinished, confirmLoading }) => {
  const {
    ZoneEmployee: { useEmployeeList },
  } = useApi('Zone')
  const { getEmployeeList, loading, employeeList } = useEmployeeList()

  const params = useParams<{ id: string }>()

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  useEffect(() => {
    if (!params.id || !visible) {
      return
    }
    getEmployeeList({ enterpriseId: +params.id, addAdmin: false, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id, visible, queryParams])

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [selectedRows, setSelectedRows] = useState<typeof employeeList>([])
  const onOk = () => {
    onFinished?.(
      selectedRows
        .filter((item) => !item.addAdmin)
        .map((item) => ({
          id: item.id,
          projectId: item.projectId,
          enterpriseId: item.enterpriseId,
          telephone: item.telephone,
          enterpriseUserName: item.enterpriseUserName,
          sex: item.sex,
          cardType: item.cardType,
          cardNo: item.cardNo,
          nativePlace: item.nativePlace,
          address: item.address,
          education: item.education,
          remark: item.remark,
        })),
    )
  }

  useEffect(() => {
    const selectedRecords = employeeList.filter((item) => item.addAdmin)
    setSelectedRowKeys(selectedRecords.map((item) => item.id))
    setSelectedRows(selectedRecords)
  }, [employeeList])

  return (
    <Modal
      open={visible}
      width={800}
      onCancel={onCancel}
      title="管理员授权"
      onOk={onOk}
      confirmLoading={confirmLoading}
    >
      <Row justify="end" style={{ marginBottom: 16 }}>
        <Form form={searchForm}>
          <Form.Item name="enterpriseUserName">
            <Input
              placeholder="请输入企业员工姓名/手机号"
              style={{ width: 280 }}
              autoComplete="off"
            />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={getQueryParams}>
          搜索
        </Button>
      </Row>
      <Table
        rowKey="id"
        columns={staffColumns}
        loading={loading}
        dataSource={employeeList}
        rowSelection={{
          type: 'checkbox',
          onChange: (keys, rows) => {
            setSelectedRowKeys(keys as any)
            setSelectedRows(rows)
          },
          selectedRowKeys,
          getCheckboxProps: (record: (typeof employeeList)[0]) => ({
            disabled: record.addAdmin,
          }),
        }}
        pagination={false}
      />
    </Modal>
  )
}
export default AddModal
