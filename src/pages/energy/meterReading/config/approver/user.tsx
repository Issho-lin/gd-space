import PersonSelect, {
  type CheckedList,
} from '@/pages/facility/workOrder/type/FlowDesign/Config/components/User'
import { Button, Icon } from '@/components'
import { useState } from 'react'
import { Row, Tag } from 'antd'

interface IProps {
  disabled?: boolean
  projectId?: number
  value?: CheckedList[]
  onChange?: (data: CheckedList[]) => void
}
const UserSelect: React.FC<IProps> = ({ disabled, projectId, value, onChange }) => {
  const [visible, setVisible] = useState(false)
  const onSubmit = (data: CheckedList[]) => {
    setVisible(false)
    onChange?.(data)
  }

  const onDeleteChange = (key: string) => {
    onChange?.(value?.filter((item) => item.key !== key) || [])
  }
  return (
    <div>
      <Button disabled={disabled} type="link" onClick={() => setVisible(true)}>
        选择人员
      </Button>
      <Row>
        {value?.map((item) => (
          <Tag
            key={item.key}
            icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
            style={{ marginBottom: 6 }}
            closable={true}
            onClose={() => onDeleteChange(item.key)}
          >
            {item.name}
          </Tag>
        ))}
      </Row>
      <PersonSelect
        visible={visible}
        onCancel={() => setVisible(false)}
        forceRender={false}
        projectId={projectId}
        onSubmit={onSubmit}
        selectedList={value}
      />
    </div>
  )
}
export default UserSelect
