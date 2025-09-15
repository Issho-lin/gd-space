import { Modal } from '@/components'
import { Row, Col, Empty } from 'antd'
import styles from './person.module.less'
interface IProps {
  visible: boolean
  onCancel?: () => void
  onSubmit?: () => void
}
const AddPerson: React.FC<IProps> = ({ visible, onCancel, onSubmit }) => {
  const onOk = () => {
    onSubmit?.()
  }
  return (
    <Modal visible={visible} onCancel={onCancel} width={960} title="选择人员" onOk={onOk}>
      <Row justify="center" className={styles.box}>
        <Col span={6}>
          <div className={styles.title}>
            <span>选择维度</span>
          </div>
          <div className={styles['check-body']}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          </div>
        </Col>
        <Col span={6}>
          <div className={styles.title}>
            <span>选择组</span>
          </div>
          <div className={styles['check-body']}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          </div>
        </Col>
        <Col span={6}>
          <div className={styles.title}>
            <span>待选</span>
            <a>全选</a>
          </div>
          <div className={styles['check-body']}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          </div>
        </Col>
        <Col span={6}>
          <div className={styles.title}>
            <span>已选</span>
            <a>清空</a>
          </div>
          <div className={styles['check-body']}>
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '40px auto' }} />
          </div>
        </Col>
      </Row>
    </Modal>
  )
}
export default AddPerson
