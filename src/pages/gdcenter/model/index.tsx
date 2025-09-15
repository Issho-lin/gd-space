/*
 * @Author: linqibin
 * @Date: 2023-03-20 11:28:01
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-20 15:22:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import DeviceTree from './tree'
import { Button, Form, NewTitle, Table } from '@/components'
import { columns } from './const'
import { Input } from 'antd'

const IoTModel: React.FC = () => {
  return (
    <MainWithFixedLeft
      tree={<DeviceTree />}
      treeContainerStyle={{
        width: 260,
        paddingLeft: 34,
        paddingTop: 80,
        position: 'relative',
      }}
    >
      <NewTitle>
        <Form layoutMode="inline">
          <Form.Item>
            <Input style={{ width: 240 }} />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search">
          搜索
        </Button>
      </NewTitle>
      <Table columns={columns} dataSource={[]} />
    </MainWithFixedLeft>
  )
}
export default IoTModel
