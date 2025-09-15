import { Regs } from '@/utils/check'

import { Form, Modal } from '@components'
import { FormInstance, Input } from 'antd'

import { useLocation } from 'react-router-dom'
import ModelSelect from '../../../common/ModelSelect'
import { useCallback, useEffect, useState } from 'react'
import { EnergyGraph } from '@/api/energy'
interface IProps {
  visible: boolean
  form: FormInstance
  id?: number
  initCheckedList?: EnergyGraph.ResEnergyModelList[]
  onCancel?: VoidFunction
  onFinish?: (values: any) => void
}
const CreateForm: React.FC<IProps> = ({
  visible,
  onCancel,
  id,
  form,
  onFinish,
  initCheckedList = [],
}) => {
  const location = useLocation()
  useEffect(() => {
    setCheckedList(initCheckedList)
  }, [visible])
  const [checkedList, setCheckedList] = useState<EnergyGraph.ResEnergyModelList[]>([])
  const onSubmit = useCallback(
    (values) => {
      const params = {
        ...values,
        modelIds: checkedList.map((v) => v.id),
        projectId: location.state.projectId,
      }
      onFinish?.(params)
    },
    [checkedList],
  )
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={id ? '编辑' : '新增'}
      width={860}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 18 } }}
      >
        <Form.Item
          name="groupName"
          label="分组名称"
          rules={[
            { required: true, message: '必填项' },
            { pattern: Regs.cnEn_Num, message: '仅限中英文及数字下划线' },
            { max: 20, message: '最长20个字符' },
          ]}
        >
          <Input autoComplete="off" placeholder="请输入分组名称" />
        </Form.Item>
      </Form>
      <ModelSelect
        projectId={location.state.projectId}
        checkedList={checkedList}
        setCheckedList={setCheckedList}
      />
    </Modal>
  )
}
export default CreateForm
