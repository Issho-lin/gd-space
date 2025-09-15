/*
 * @Author: linqibin
 * @Date: 2024-06-19 17:31:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-20 09:34:56
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal } from '@components'
import MindMap from './mindMap'
import type { ResEnergyLossView } from '@/api/energy/overview'

interface IProps {
  visible: boolean
  onCancel: VoidFunction
  data: ResEnergyLossView | null
  projectId?: number
  queryDate: string
}

const SubItemModal: React.FC<IProps> = ({ visible, onCancel, data, projectId, queryDate }) => {
  return (
    <Modal
      title="分项预览"
      open={visible}
      onCancel={onCancel}
      width="70vw"
      centered
      footer={null}
      styles={{ body: { maxHeight: 'unset' } }}
    >
      {!!data && <MindMap data={data} projectId={projectId} queryDate={queryDate} />}
    </Modal>
  )
}
export default SubItemModal
