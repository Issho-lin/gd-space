/*
 * @Author: linqibin
 * @Date: 2024-05-14 16:03:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-22 14:53:12
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal } from '@components'
import { Button } from 'antd'

interface IProps {
  value?: number
  unit?: string
  visible?: boolean
  onAuto?: () => void
  onHandle?: () => void
  onGenerate?: () => void
  onCancel?: () => void
  autoLoading?: boolean
  generateLoading?: boolean
}

const DiffModal: React.FC<IProps> = ({
  value = 0,
  unit,
  visible,
  onAuto,
  onHandle,
  onGenerate,
  onCancel,
  autoLoading,
  generateLoading,
}) => {
  return (
    <Modal
      title="提示"
      open={visible}
      footer={
        <Button.Group>
          <Button
            type="primary"
            style={{ width: 100 }}
            onClick={onAuto}
            loading={autoLoading}
            disabled={generateLoading}
          >
            自动分摊
          </Button>
          <Button
            type="primary"
            style={{ width: 100 }}
            onClick={onHandle}
            disabled={generateLoading || autoLoading}
          >
            手动调整
          </Button>
          <Button
            type="primary"
            style={{ width: 100 }}
            onClick={onGenerate}
            loading={generateLoading}
            disabled={autoLoading}
          >
            直接生成
          </Button>
          <Button
            style={{ width: 100 }}
            onClick={onCancel}
            disabled={generateLoading || autoLoading}
          >
            取消
          </Button>
        </Button.Group>
      }
      onCancel={onCancel}
    >
      <div style={{ lineHeight: '32px' }}>
        <div>
          <strong>当前定额计划和能耗定额量存在差值</strong>
        </div>
        <div>
          需要<span style={{ color: 'red' }}>{value > 0 ? '减少' : '增加'}</span>
          <strong style={{ color: 'red', fontSize: 16 }}>
            {Math.abs(parseFloat(value?.toFixed(3)))}
            {unit}
          </strong>
        </div>
        <div>自动分摊：将计划差值平均分摊到每一天。</div>
        <div>手动调整：返回计划编辑页面手动调整计划差值。</div>
        <div>直接生成：忽略差值，以计划的实际定额生成计划。</div>
      </div>
    </Modal>
  )
}
export default DiffModal
