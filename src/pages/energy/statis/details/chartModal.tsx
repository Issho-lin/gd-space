/*
 * @Author: linqibin
 * @Date: 2024-07-18 09:56:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 14:18:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer } from '@components'
import Chart from './chart'

interface IP {
  visible: boolean
  onClose?: VoidFunction
  unit: string
  data: {
    xData: string[]
    usedDegrees: string[]
    cost: string[]
  }
  subItemName?: string
}

const ChartModal: React.FC<IP> = ({ visible, onClose, data, unit, subItemName }) => {
  return (
    <Drawer open={visible} title="用能曲线图" width={800} onClose={onClose}>
      <Chart
        themeColor="#619bf3"
        name="用量"
        unit={unit}
        subItemName={subItemName}
        xData={data.xData}
        data={data.usedDegrees}
      />

      <Chart
        themeColor="#7978ff"
        name="费用"
        unit="元"
        subItemName={subItemName}
        xData={data.xData}
        data={data.cost}
      />
    </Drawer>
  )
}
export default ChartModal
