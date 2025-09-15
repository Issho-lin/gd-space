import { Icon, Modal } from '@/components'
import { Col, Divider, Input, Row, Space } from 'antd'
import cx from 'classnames'
import { useEffect, useState } from 'react'
import styles from './setOptions.module.less'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: string) => void
  defaultOptions?: string
  confirmLoading?: boolean
}

const SetOptions: React.FC<IP> = ({ visible, onCancel, onSubmit, defaultOptions, confirmLoading }) => {
  const [data, setData] = useState<string[]>([])

  const onAdd = () => {
    setData((pre) => [...pre, ''])
  }

  const onDelete = (index: number) => {
    setData((pre) => pre.filter((_, i) => i !== index))
  }

  const onMove = (dir: 'up' | 'down', index: number) => {
    if (dir === 'up' && index === 0) return
    if (dir === 'down' && index === data.length - 1) return
    setData((pre) => {
      const targetIndex = dir === 'up' ? index - 1 : index + 1
      const temp = pre[index]
      pre[index] = pre[targetIndex]
      pre[targetIndex] = temp
      return [...pre]
    })
  }

  const onOk = () => {
    onSubmit?.(JSON.stringify(data))
  }

  useEffect(() => {
    try {
      if (!defaultOptions) {
        setData([])
        return
      }
      const options = JSON.parse(defaultOptions)
      setData(options)
    } catch (error) {}
  }, [defaultOptions])

  return (
    <Modal open={visible} title="选项设置" onCancel={onCancel} width={640} onOk={onOk} confirmLoading={confirmLoading}>
      <div className={styles.table}>
        <Row className={styles.thead}>
          <Col className={styles.cell} span={4}>
            序号
          </Col>
          <Col className={styles.cell} span={12}>
            显示字段
          </Col>
          <Col className={styles.cell} span={8}>
            操作
          </Col>
        </Row>
        {data.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <Row key={index} className={styles.tRow}>
            <Col className={styles.cell} span={4}>
              {index + 1}
            </Col>
            <Col className={styles.cell} span={12}>
              <Input
                value={item}
                onChange={(e) =>
                  setData((pre) => {
                    pre[index] = e.target.value
                    return [...pre]
                  })
                }
              />
            </Col>
            <Col className={styles.cell} span={8}>
              <Space>
                <a
                  style={index === 0 ? { pointerEvents: 'none', color: '#BBCBE5' } : {}}
                  onClick={() => onMove('up', index)}
                >
                  上移
                </a>
                <Divider type="vertical" />
                <a
                  style={
                    index === data.length - 1 ? { pointerEvents: 'none', color: '#BBCBE5' } : {}
                  }
                  onClick={() => onMove('down', index)}
                >
                  下移
                </a>
                <Divider type="vertical" />
                <a onClick={() => onDelete(index)}>删除</a>
              </Space>
            </Col>
          </Row>
        ))}

        <Row justify="center" className={cx(styles.tRow, styles.button)} onClick={onAdd}>
          <Icon name="add" />
          添加
        </Row>
      </div>
    </Modal>
  )
}
export default SetOptions
