import cx from 'classnames'
import { Form, Modal } from '@components'
import styles from './index.module.less'
import { BuildOutlined } from '@ant-design/icons'
import { useCallback, useState } from 'react'
import CreateForm, { FieldType } from './form'
import FromModel from './fromModel'
interface IP {
  visible: boolean
  loading: boolean
  projectId?: number
  onFinish?: (v: FieldType | number) => void
  onCancel?: VoidFunction
}
const CreateModel: React.FC<IP> = ({ visible, loading, projectId, onFinish, onCancel }) => {
  const [createForm] = Form.useForm()
  const [bool, setBool] = useState<boolean>(false)
  const [createVisible, setCreateVisible] = useState<boolean>(false)
  const [modelVisible, setModelVisible] = useState<boolean>(false)
  const onConfirm = useCallback(() => {
    if (bool) {
      setModelVisible(true)
    } else {
      createForm.resetFields()
      setCreateVisible(true)
    }
  }, [bool])

  const createCancel = useCallback(() => {
    if (bool) {
      setModelVisible(false)
    } else {
      setCreateVisible(false)
    }
  }, [bool])
  const createFinish = useCallback(() => {
    const res = createForm.getFieldsValue()
    onFinish?.(res)
    createCancel()
  }, [createCancel, onFinish])
  const createFormFinish = useCallback(
    (id: number) => {
      onFinish?.(id)
      createCancel()
    },
    [createCancel, onFinish],
  )
  return (
    <Modal title="新增" open={visible} onOk={onConfirm} onCancel={onCancel}>
      <div className={styles['create-group']}>
        <div
          className={cx(styles['create-card'], { [styles['create-card-active']]: !bool })}
          onClick={() => setBool(false)}
        >
          <i className="iconfont icon-createInit" style={{ fontSize: 40 }} />
          从空白模型创建
        </div>
        <div
          className={cx(styles['create-card'], { [styles['create-card-active']]: bool })}
          onClick={() => setBool(true)}
        >
          <i className="iconfont icon-template" style={{ fontSize: 40 }} />
          选择模板创建
        </div>
      </div>
      <CreateForm
        projectId={projectId}
        form={createForm}
        visible={createVisible}
        loading={loading}
        onFinish={createFinish}
        onCancel={createCancel}
      />
      <FromModel
        projectId={projectId}
        visible={modelVisible}
        loading={loading}
        onFinish={createFormFinish}
        onCancel={createCancel}
      />
    </Modal>
  )
}
export default CreateModel
