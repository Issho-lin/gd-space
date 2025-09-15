/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-21 14:18:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import DeviceCircle from './circle'
import Divider from './divider'
import DeviceType from './deviceType'

const DeviceOverview: React.FC<{ deviceData: any; deviceType: any }> = ({
  deviceData,
  deviceType,
}) => {
  return (
    <>
      <DeviceCircle deviceData={deviceData} />
      <Divider />
      <DeviceType data={deviceType} />
    </>
  )
}
export default DeviceOverview
