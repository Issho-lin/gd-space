/*
 * @Author: linqibin
 * @Date: 2023-06-29 14:19:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 11:44:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Modal, Select } from '@/components'
import { InputNumber, Row } from 'antd'
import { useMemo, useState } from 'react'
import styles from './repairPerson.module.less'
import { useApi, useLocation } from '@/hooks'

interface Value {
  repairStaffId: number
  repairStaffName: string
  manHour: number
}

interface IP {
  value?: Value[]
  onChange?: (value?: Value[]) => void
}

const RepairPerson: React.FC<IP> = ({ value, onChange }) => {
  const { query } = useLocation()

  const {
    WorkOrderProcess: { useEmployeeUser },
  } = useApi('Facility')

  const { getEmployeeUser, employeeUser } = useEmployeeUser()

  const [form] = Form.useForm()

  const [showSelect, setShowSelect] = useState(false)

  const onSubmit = (data: any) => {
    setShowSelect(false)
    onChange?.(
      employeeUser
        ?.filter((item) => data.staffIds?.includes(item.userId))
        ?.map((item) => ({
          repairStaffId: item.userId,
          repairStaffName: item.userName,
          manHour: 0,
        })),
    )
  }

  const onClose = (key: number) => {
    onChange?.(value?.filter((item) => item.repairStaffId !== key))
  }

  const onAdd = () => {
    setShowSelect(true)
    form.setFieldsValue({
      staffIds: value?.map((item) => item.repairStaffId),
    })
    if (!query?.projectId) {
      return
    }
    getEmployeeUser({
      projectId: +query.projectId,
    })
  }

  const onChangeManHour = (v: number | null, id: number) => {
    onChange?.(
      value?.map((item) => {
        if (item.repairStaffId === id) {
          return {
            ...item,
            manHour: v ?? 0,
          }
        }
        return item
      }),
    )
  }

  const totalWorkHour = useMemo(() => {
    return value?.reduce((total, item) => {
      return total + item.manHour
    }, 0)
  }, [value])

  return (
    <>
      <div className={styles.table}>
        <span className={styles.total}>实际总工时：{totalWorkHour}分钟</span>
        <div className={styles['table-header']}>维修人员</div>
        <div className={styles['table-body']}>
          {value?.map((item) => (
            <div key={item.repairStaffId} className={styles['table-body-item']}>
              <div className={styles.name}>{item.repairStaffName}</div>
              <Row align="middle">
                工时：
                <InputNumber
                  value={item.manHour}
                  onChange={(v) => onChangeManHour(v, item.repairStaffId)}
                />
                &nbsp;分钟
              </Row>
              <Icon
                name="close-circle-fill"
                color="#c0c4cc"
                onClick={() => onClose(item.repairStaffId)}
              />
            </div>
          ))}
          <div className={styles['table-body-item']}>
            <a onClick={onAdd}>
              <Icon name="roundadd" />
              &nbsp; 添加
            </a>
          </div>
        </div>
      </div>
      <Modal
        title="选择维修人员"
        open={showSelect}
        onCancel={() => setShowSelect(false)}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layoutMode="vertical"
          onFinish={onSubmit}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
        >
          <Form.Item name="staffIds" label="项目人员">
            <Select style={{ width: '100%' }} mode="multiple">
              {employeeUser.map((item) => (
                <Select.Option key={item.userId} value={item.userId}>
                  {item.userName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  )
}

export default RepairPerson
