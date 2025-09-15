import { FormInstanceType } from '@/components/form/type'
import { Form, Modal } from '@components'

import { useState, useMemo, useCallback, useEffect } from 'react'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import type { CheckedList } from '@/pages/facility/components/PersonSelect'
import { Col, message, Row, Tag } from 'antd'
import ModelSelect from '../../../common/ModelSelect'
import { useLocation } from 'react-router-dom'
import { EnergyGraph } from '@/api/energy'

export type selectedList = {
  userName: string
  userId: number
  userCode: string
  type: 'employee' | 'role'
  id: number
}
interface IP {
  visible: boolean
  editId?: number
  onCancel: VoidFunction
  onFinish: (values: any) => void
  initCheckedList?: EnergyGraph.ResEnergyModelList[]
  initPerson?: selectedList[]
  form: FormInstanceType
}
const CreateForm: React.FC<IP> = ({
  visible,
  onCancel,
  form,
  onFinish,
  initCheckedList = [],
  initPerson = [],
  editId,
}) => {
  const [messageApi, contextHolder] = message.useMessage()

  const location = useLocation()

  const [person, setPerson] = useState(false)

  const [selected, setSelected] = useState<selectedList[]>([])

  const [checkedList, setCheckedList] = useState<EnergyGraph.ResEnergyModelList[]>([])

  const onOk = useCallback((data) => {
    setSelected(
      data.map((i) => ({
        userName: i.name,
        userId: i.id,
        userCode: i.code,
        ...i,
      })),
    )
    setPerson(false)
  }, [])
  const selectedData = useMemo<CheckedList[]>(() => {
    return selected.map((v) => {
      return {
        code: v.userCode,
        id: v.id,
        key: `${v.type}_${v.id}`,
        name: v.userName,
        type: v.type,
      }
    })
  }, [selected])
  const onCancelSelected = (id: number) => {
    setSelected((p) => {
      return p.filter((v) => v.userId !== id)
    })
  }

  const onConfirm = useCallback(() => {
    if (selectedData.length) {
      const params = {
        modelIds: checkedList.map((v) => v.id),
        userList: selectedData.map((v) => {
          if (v.type === 'employee') {
            return {
              userType: 1,
              employeeName: v.name,
              employeeCode: v.code,
              userId: v.id,
            }
          } else {
            return {
              userType: 2,
              employeeName: v.name,
              postId: v.id,
            }
          }
        }),
      }
      onFinish?.(params)
    } else {
      messageApi.warning('请选择人员')
    }
  }, [selectedData, checkedList])

  useEffect(() => {
    setSelected(initPerson)
    setCheckedList(initCheckedList)
  }, [visible, initPerson, initCheckedList])
  return (
    <Modal
      title={editId === undefined ? '授权' : '编辑授权'}
      open={visible}
      onOk={form.submit}
      onCancel={onCancel}
      width={1020}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        layoutMode="vertical"
        onFinish={onConfirm}
      >
        <Form.Item name="userList" label="用户名称" required>
          {editId === undefined && (
            <Row>
              <Col span={2}></Col>
              <Col span={20}>
                <a onClick={() => setPerson(true)}>选择人员</a>
              </Col>
            </Row>
          )}
          <Row style={{ marginBottom: 20 }}>
            <Col span={2}></Col>
            <Col span={20}>
              {selectedData.map((v) => (
                <Tag
                  key={v.key}
                  closeIcon={editId === undefined}
                  onClose={() => onCancelSelected(v.id)}
                >
                  {v.name}
                </Tag>
              ))}
            </Col>
          </Row>
        </Form.Item>
      </Form>
      <ModelSelect
        projectId={location.state.projectId}
        checkedList={checkedList}
        setCheckedList={setCheckedList}
        canGroup={true}
      />
      <PersonSelect
        visible={person}
        userIdFileName="userId"
        selectedList={selectedData}
        onCancel={() => setPerson(false)}
        onSubmit={onOk}
        confirmLoading={false}
      />
      {contextHolder}
    </Modal>
  )
}
export default CreateForm
