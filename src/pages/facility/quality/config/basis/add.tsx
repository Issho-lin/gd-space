import styles from './add.module.less'
import { Modal, Form, Select } from '@/components'
import PersonSelect from '../../../components/PersonSelect'
import type { CheckedList } from '../../../components/PersonSelect'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useState } from 'react'
import { Row, Tag } from 'antd'
interface IProps {
  visible: boolean
  createForm: FormInstanceType
  onClose: () => void
  onFinish: (v: any) => void
  projectOptions: OptionsType[]
  confirmLoading?: boolean
}
const AddWorkFlow: React.FC<IProps> = ({
  visible,
  createForm,
  onClose,
  onFinish,
  projectOptions,
  confirmLoading
}) => {
  const [personList, setPersonList] = useState<CheckedList[]>([])
  const [showPerson, setShowPerson] = useState(false)
  const onOpenPersonSelect = () => {
    setShowPerson(true)
  }
  const onPersonSelect = useCallback(
    (value: any) => {
      setPersonList(value)
      createForm.setFieldsValue({
        person: [...value.map((item: any) => ({ ...item }))],
      })
      setShowPerson(false)
    },
    [createForm],
  )
  const onDeletePerson = (item: CheckedList) => {
    setPersonList((list) => list.filter((key) => !(key.id === item.id && key.type === item.type)))
  }

  return (
    <Modal
      afterClose={() => {
        setPersonList([])
      }}
      open={visible}
      title={'新增'}
      width={460}
      onCancel={onClose}
      onOk={() => {
        createForm.submit()
      }}
      className={styles.addStatus}
      confirmLoading={confirmLoading}
    >
      <Form
        form={createForm}
        onFinish={onFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item name="projectId" label="项目名称" rules={[{ required: true }]}>
          <Select options={projectOptions} placeholder="请选择项目名称" />
        </Form.Item>
        <Form.Item
          label="审批人"
          required
          name="person"
          rules={[
            {
              validator: () => {
                if (personList.length === 0) {
                  return Promise.reject(new Error('请选择消息接收人'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <a onClick={onOpenPersonSelect} style={{ marginLeft: 20 }}>
            选择
          </a>
        </Form.Item>
        <Form.Item
          labelCol={{ span: 3 }}
          wrapperCol={{ span: 21 }}
          label={<span style={{ opacity: 0 }} />}
          colon={false}
        >
          <Row>
            {personList.map((item) => (
              <Tag
                key={`${item.type}-${item.id}`}
                closable
                onClose={() => onDeletePerson(item)}
                color="blue"
                style={{ marginBottom: 10 }}
              >
                {item.name}
              </Tag>
            ))}
          </Row>
        </Form.Item>
      </Form>
      <PersonSelect
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onPersonSelect}
        selectedList={personList}
      />
    </Modal>
  )
}
export default AddWorkFlow
