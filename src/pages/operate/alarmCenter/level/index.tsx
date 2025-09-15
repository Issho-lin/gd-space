import Main from '@/layouts/main'
import { Button, ButtonSeries, FuncButton, NewTitle, Select, Table } from '@components'
import { useColumn } from '@hooks'
import { useProjectStore } from '@store/projects'
import { Form, Input, Modal } from 'antd'
import { useState } from 'react'

const AlarmLevel: React.FC = () => {
  const [form] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const projectList = useProjectStore((state) => state.projectList)

  const [columns] = useColumn({
    _columns: [
      {
        title: '所属项目',
        key: 'projectName',
      },
      {
        title: '告警等级',
        key: 'level',
      },
      {
        title: '创建人',
        key: 'creator',
      },
      {
        title: '创建时间',
        key: 'createTime',
      },
      {
        title: '状态',
        key: 'status',
      },
    ],
    actions: ['edit', 'delete', 'invoke'],
  })

  const handleSubmit = async () => {
    const values = await form.validateFields()
    console.log(values)
    setVisible(false)
    form.resetFields()
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => {
              form.resetFields()
              setVisible(true)
            }}
          />
        }
      >
        <Form layout="inline">
          <Form.Item>
            <Select options={projectList} style={{ width: 220 }} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary">搜索</Button>
          <Button>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table columns={columns} dataSource={[]} />

      <Modal
        title="新增告警等级"
        open={visible}
        onOk={handleSubmit}
        onCancel={() => {
          setVisible(false)
          form.resetFields()
        }}
      >
        <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 15 }}>
          <Form.Item
            label="所属项目"
            name="projectId"
            rules={[{ required: true, message: '请选择所属项目' }]}
          >
            <Select options={projectList} placeholder="请选择所属项目" />
          </Form.Item>
          <Form.Item
            label="等级名称"
            name="levelName"
            rules={[
              { required: true, message: '请输入等级名称' },
              {
                pattern: /^[\u4e00-\u9fa5a-zA-Z0-9]+$/,
                message: '等级名称只能包含中文、字母和数字',
              },
            ]}
          >
            <Input placeholder="请输入等级名称" maxLength={50} showCount />
          </Form.Item>
          <Form.Item label="备注" name="remark">
            <Input.TextArea rows={4} placeholder="请输入备注信息" maxLength={500} showCount />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}

export default AlarmLevel
