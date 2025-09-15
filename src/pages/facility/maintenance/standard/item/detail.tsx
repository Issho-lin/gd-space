import cx from 'classnames'
import styles from './detail.module.less'
import { Descriptions } from 'antd'
import { Drawer } from '@/components'
import type { MaintenanceStandard } from '@/api/facility'
import { INPUT_TYPE_MAP, PERIOD_MAP } from '../const'
interface IProps {
  visible: boolean
  onClose: () => void
  detailData?: MaintenanceStandard.ResMaintenanceStdItemPages
}
const Detail: React.FC<IProps> = ({ visible, onClose, detailData }) => {
  return (
    <Drawer title="查看" visible={visible} onClose={onClose} width={660}>
      <h2 className={styles.title}>
        <div className={cx(styles.left)}>保养项详情</div>
      </h2>
      <Descriptions bordered column={2}>
        <Descriptions.Item label="检查标准名称" span={2}>
          {detailData?.name}
        </Descriptions.Item>
        <Descriptions.Item label="所属项目" span={2}>
          {detailData?.projectName}
        </Descriptions.Item>
        <Descriptions.Item label="资产品类" span={2}>
          {detailData?.assetClassificationName}
        </Descriptions.Item>
        <Descriptions.Item label="保养周期">
          {detailData?.period ? PERIOD_MAP.get(detailData?.period) : null}
        </Descriptions.Item>
        <Descriptions.Item label="输入类型">
          {detailData?.inputType ? INPUT_TYPE_MAP.get(detailData?.inputType) : null}
        </Descriptions.Item>
        {detailData?.inputType === 3 || detailData?.inputType === 4 ? (
          <Descriptions.Item label="文本或拍图">
            {`检查项${detailData?.inputParams.check}(${
              detailData?.inputParams.require ? '必填' : '非必填'
            })`}
          </Descriptions.Item>
        ) : null}
        {detailData?.inputType === 2 ? (
          <Descriptions.Item label="取值">
            {`最大值${detailData?.inputParams.max} || 最小值${detailData?.inputParams.min}`}
          </Descriptions.Item>
        ) : null}
        {detailData?.inputType === 1 ? (
          <Descriptions.Item label="判断选项">
            {detailData?.inputParams.judgeOption}
          </Descriptions.Item>
        ) : null}
        {detailData?.inputType === 1 ? (
          <Descriptions.Item label="正常值">
            {detailData?.inputParams.judgeNormal}
          </Descriptions.Item>
        ) : null}
      </Descriptions>
    </Drawer>
  )
}
export default Detail
