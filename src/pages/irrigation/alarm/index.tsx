/*
 * @Author: linqibin
 * @Date: 2025-05-19 09:30:11
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 09:51:25
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import ElevatorAlarm from '@/pages/integration/elevator/alarm'

const AlarmList: React.FC = () => {
  return (
    <ElevatorAlarm
      categoryIds="smart_building_control"
      subCategoryIds="water_intelligent_irrigation"
    />
  )
}
export default AlarmList
