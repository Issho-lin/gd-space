/*
 * @Author: linqibin
 * @Date: 2023-03-20 11:31:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-20 15:38:01
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Select, Table } from '@/components'
import { columns } from './const'
import Main from '@/layouts/main'

const DeviceData: React.FC = () => {
  return (
    <Main>
      <NewTitle>
        <Select style={{ width: 240 }} options={[]} />
      </NewTitle>
      <Table columns={columns} dataSource={[]} />
    </Main>
  )
}
export default DeviceData
