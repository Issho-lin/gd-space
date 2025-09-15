/*
 * @Author: liuyue
 * @Date: 2023-06-12 16:16:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:49:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table, Title, Drawer, SubTitle, Empty } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useEffect, useState } from 'react'
import { _columns } from './const'
import { Card } from 'antd'
import Main from '@/layouts/main'
// import styles from './index.less'

const Record: React.FC = () => {
  const {
    AssetRecord: { useAssetAdjustRecordApi },
  } = useApi('Facility')
  const { getAssetAdjustRecordPage, total, adjustRecordList, loading } = useAssetAdjustRecordApi()
  //列表
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [visible, setVisible] = useState(false)
  const [curItem, setCurItem] = useState<typeof adjustRecordList[0]>()

  useEffect(() => {
    getAssetAdjustRecordPage({
      ...page,
    })
  }, [getAssetAdjustRecordPage, page])

  const onActions = (type: string, record: typeof adjustRecordList[0]) => {
    console.log(type, record)
    if (type === 'detail') {
      setVisible(true)
      setCurItem(record)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 100,
    onClick: onActions,
  })

  return (
    <Main>
      <Title nameOnly={true} />
      <Table
        columns={columns}
        dataSource={adjustRecordList}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Drawer open={visible} title="详情" width={860} onClose={() => setVisible(false)}>
        <SubTitle style={{ margin: '20px 0' }}>调整前</SubTitle>
        <Card style={{ marginBottom: 40 }}>
          {curItem?.oldContent ? curItem.oldContent : <Empty />}
        </Card>

        <SubTitle style={{ margin: '20px 0' }}>调整后</SubTitle>
        <Card>{curItem?.newContent ? curItem.newContent : <Empty />}</Card>
      </Drawer>
    </Main>
  )
}

export default Record
