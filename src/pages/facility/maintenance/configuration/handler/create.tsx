/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 09:19:48
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { FormInstanceType } from '@/components/form/type'
import { Form, Modal, Select } from '@/components'
import { Divider, Tag, Row, Col } from 'antd'
import { useContext, useEffect, useState } from 'react'
import { DefaultValuesContext } from '../index'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import type { CheckedList } from '@/pages/facility/components/PersonSelect'
import type { MaintenanceType } from '@/api/facility'
interface IProps {
  form: FormInstanceType
  visible: boolean
  defaultVal?: MaintenanceType.ResHandlerPagesList
  onClose: () => void
  onFinish: (v: any) => void
  confirmLoading?: boolean
}
const CreateForm: React.FC<IProps> = ({ form, onFinish, onClose, visible, defaultVal, confirmLoading }) => {
  const { projectOptions } = useContext(DefaultValuesContext)
  const [visiblePerson, setVisiblePerson] = useState<boolean>(false)
  const [current, setCurrent] = useState<string>('') // 当前正在编辑哪一种
  const [personList, setPersonList] = useState<CheckedList[]>([])
  const [delivery, setDelivery] = useState<CheckedList[]>([]) // 派单人
  const [handler, setHandler] = useState<CheckedList[]>([]) // 处理人
  const [close, setClose] = useState<CheckedList[]>([]) // 关闭人
  const choosePerson = (target: string) => {
    if (target === 'delivery') setPersonList(delivery)
    if (target === 'handler') setPersonList(handler)
    if (target === 'close') setPersonList(close)
    setCurrent(target)
    setVisiblePerson(true)
  }
  const onCancelPerson = () => {
    setCurrent('')
    setVisiblePerson(false)
  }
  const onCloseModal = () => {
    setPersonList([])
    setDelivery([])
    setClose([])
    setHandler([])
    setCurrent('')
    onClose()
  }
  const onFinishPerson = (values: CheckedList[]) => {
    const { employeeArr, roleArr } = filterRole(values)
    // 派单人
    if (current === 'delivery') {
      form.setFieldsValue({
        delivery: {
          dispatchers: employeeArr,
          dispatcherPosts: roleArr,
        },
      })
      setDelivery(values)
    }
    // 处理人
    if (current === 'handler') {
      form.setFieldsValue({
        handler: { processeds: employeeArr, processedPosts: roleArr },
      })
      setHandler(values)
    }
    // 关闭人
    if (current === 'close') {
      form.setFieldsValue({
        close: {
          closeReviewers: employeeArr,
          closeReviewPosts: roleArr,
        },
      })
      setClose(values)
    }
    onCancelPerson()
  }
  useEffect(() => {
    setPersonList([])
    setDelivery([])
    setClose([])
    setHandler([])
    setCurrent('')
  }, [visible])
  useEffect(() => {
    if (!defaultVal) return
    const dispatchers = reducerRole(defaultVal.dispatchers, defaultVal.dispatchersName)
    const dispatcherPosts = reducerRole(defaultVal.dispatcherPosts, defaultVal.dispatcherPostsName)
    const processeds = reducerRole(defaultVal.processeds, defaultVal.processedsName)
    const processedPosts = reducerRole(defaultVal.processedPosts, defaultVal.processedPostsName)
    const closeReviewers = reducerRole(defaultVal.closeReviewers, defaultVal.closeReviewersName)
    const closeReviewPosts = reducerRole(
      defaultVal.closeReviewPosts,
      defaultVal.closeReviewPostsName,
    )
    form.setFieldsValue({
      projectId: defaultVal.projectId,
      delivery: {
        dispatchers: dispatchers.map((item) => ({ employeeId: item.id, employeeName: item.name })),
        dispatcherPosts: dispatcherPosts.map((item) => ({ roleId: item.id, roleName: item.name })),
      },
      handler: {
        processeds: processeds.map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        })),
        processedPosts: processedPosts.map((item) => ({ roleId: item.id, roleName: item.name })),
      },
      close: {
        closeReviewers: closeReviewers.map((item) => ({
          employeeId: item.id,
          employeeName: item.name,
        })),
        closeReviewPosts: closeReviewPosts.map((item) => ({
          roleId: item.id,
          roleName: item.name,
        })),
      },
    })
    setDelivery([
      ...dispatchers.map(
        (item): CheckedList => ({ ...item, type: 'employee', key: `employee_${item.id}` }),
      ),
      ...dispatcherPosts.map(
        (item): CheckedList => ({ ...item, type: 'role', key: `role_${item.id}` }),
      ),
    ])
    setHandler([
      ...processeds.map(
        (item): CheckedList => ({ ...item, type: 'employee', key: `employee_${item.id}` }),
      ),
      ...processedPosts.map(
        (item): CheckedList => ({ ...item, type: 'role', key: `role_${item.id}` }),
      ),
    ])
    setClose([
      ...closeReviewers.map(
        (item): CheckedList => ({ ...item, type: 'employee', key: `employee_${item.id}` }),
      ),
      ...closeReviewPosts.map(
        (item): CheckedList => ({ ...item, type: 'role', key: `role_${item.id}` }),
      ),
    ])
  }, [defaultVal, form])
  return (
    <Modal
      open={visible}
      onCancel={onCloseModal}
      onOk={() => form.submit()}
      width={780}
      title="处理人权限设置"
      confirmLoading={confirmLoading}
    >
      <PersonSelect
        visible={visiblePerson}
        onCancel={onCancelPerson}
        onSubmit={onFinishPerson}
        selectedList={personList}
      />
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 12 } }}
      >
        <Form.Item
          name="projectId"
          label="项目名称"
          rules={[{ required: true }]}
          wrapperCol={{ span: 12 }}
        >
          <Select options={projectOptions} placeholder="请选择项目名称" />
        </Form.Item>
        <Form.Item
          name="delivery"
          label="公共保养池-派单人权限"
          rules={[{ required: true, message: '请选择公共保养池-派单人' }]}
          tooltip="当保养计划的处理人选择“保养池-保养池权限可见”时，可调度派单人的权限在此处配置"
        >
          <a onClick={() => choosePerson('delivery')} style={{ marginLeft: 20 }}>
            选择
          </a>
        </Form.Item>
        <Form.Item noStyle>
          <Row>
            <Col offset={6}>
              {delivery.map((item) => (
                <Tag key={item.key} color="blue" style={{ marginBottom: 10 }}>
                  {item.name}
                </Tag>
              ))}
            </Col>
          </Row>
        </Form.Item>
        <Divider />
        <Form.Item
          name="handler"
          label="公共保养池-处理人权限"
          rules={[{ required: true, message: '请选择公共保养池-处理人' }]}
          tooltip="当保养计划的处理人选择“保养池-保养池权限可见”时，可领单人的权限在此处配置"
        >
          <a onClick={() => choosePerson('handler')} style={{ marginLeft: 20 }}>
            选择
          </a>
        </Form.Item>
        <Form.Item noStyle>
          <Row>
            <Col offset={6}>
              {handler.map((item) => (
                <Tag key={item.key} color="blue" style={{ marginBottom: 10 }}>
                  {item.name}
                </Tag>
              ))}
            </Col>
          </Row>
        </Form.Item>
        <Divider />
        <Form.Item
          name="close"
          label="关闭审核人"
          rules={[{ required: true, message: '请选择关闭审核人' }]}
          tooltip="任务执行人关闭任务时，需要进行审核，此处设置此业务类型的审核人"
        >
          <a onClick={() => choosePerson('close')} style={{ marginLeft: 20 }}>
            选择
          </a>
        </Form.Item>
        <Form.Item noStyle>
          <Row>
            <Col offset={6}>
              {close.map((item) => (
                <Tag key={item.key} color="blue" style={{ marginBottom: 10 }}>
                  {item.name}
                </Tag>
              ))}
            </Col>
          </Row>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateForm
function filterRole(arr: CheckedList[]): {
  employeeArr: { employeeId: number; employeeName: string }[]
  roleArr: { roleId: number; roleName: string }[]
} {
  const employeeArr: { employeeId: number; employeeName: string }[] = []
  const roleArr: { roleId: number; roleName: string }[] = []
  arr.forEach((item) => {
    if (item.type === 'employee') {
      employeeArr.push({ employeeId: item.id, employeeName: item.name })
    }
    if (item.type === 'role') {
      roleArr.push({ roleId: item.id, roleName: item.name })
    }
  })
  return { employeeArr, roleArr }
}
function reducerRole(idStr: string | null, nameStr: string | null): { id: number; name: string }[] {
  if (idStr === null || nameStr === null) return []
  const idArr = idStr.split(',')
  return nameStr.split(',').map((item, idx) => ({
    id: +idArr[idx],
    name: item,
  }))
}
