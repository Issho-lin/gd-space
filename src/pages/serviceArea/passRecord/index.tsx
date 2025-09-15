/*
 * @Author: linqibin
 * @Date: 2025-05-14 17:32:53
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-10 15:10:16
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import FilterForm from '@/pages/community/park/record/filterForm'
import { useApi, useColumn } from '@hooks'
import { useProjectStore } from '@store/projects'
import { _columns, detailColumns } from './const'
import { Button, Descriptions, Drawer, NewTitle, PreviewImg, Table } from '@components'
import { DatePicker, Form, Tabs } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { useUserStore } from '@store/user'

const PassRecord: React.FC = () => {
  const projectList = useProjectStore((state) => state.projectList)

  const { useServiceCarRecordApi } = useApi('ServiceArea')
  const { getCarRecordList, carRecordList, total, loading, exportCadrRecord, exportLoading } =
    useServiceCarRecordApi()

  const [filterForm] = Form.useForm()

  const [filters, setFilters] = useState<any>({
    startTime: dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
    endTime: dayjs().format('YYYY-MM-DD'),
  })
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getCarRecordList({
      ...page,
      ...filters,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page])

  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()

    const { openTime, type, projectId, searchKey } = values
    const [startTime, endTime] =
      openTime?.map((item: string) => dayjs(item).format('YYYY-MM-DD')) || []

    setFilters({
      projectId,
      carNumber: searchKey,
      startTime,
      endTime,
      entryExitType: type,
    })
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  const [detailData, setDetailData] = useState<(typeof carRecordList)[0]>()

  const [showDetail, setShowDetail] = useState(false)

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    width: 120,
    fixed: 'right',
    onClick: (action, record) => {
      console.log(action, record)
      setDetailData(record)
      setShowDetail(true)
    },
  })

  const imagePath = useUserStore((state) => state.imagePath)

  const dataSource = useMemo(() => {
    return carRecordList.map((item) => {
      return {
        ...item,
        entryPicUrl: imagePath + item.entryPicUrl,
        exitPicUrl: imagePath + item.exitPicUrl,
      }
    })
  }, [carRecordList, imagePath])

  const items = useMemo(() => {
    return [
      {
        label: '基本信息',
        key: '1',
        children: (
          <Descriptions style={{ marginTop: 40 }}>
            <Descriptions.Item label="车牌号">{detailData?.carNumber ?? '--'}</Descriptions.Item>
            <Descriptions.Item label="车辆类型">{detailData?.carType ?? '--'}</Descriptions.Item>
            <Descriptions.Item label="进场时间">{detailData?.entryTime ?? '--'}</Descriptions.Item>
            <Descriptions.Item label="出场时间">{detailData?.exitTime ?? '--'}</Descriptions.Item>
            <Descriptions.Item label="进场图片">
              {detailData?.entryPicUrl ? <PreviewImg src={detailData.entryPicUrl} /> : '--'}
            </Descriptions.Item>
            <Descriptions.Item label="出场图片">
              {detailData?.exitPicUrl ? <PreviewImg src={detailData.exitPicUrl} /> : '--'}
            </Descriptions.Item>
          </Descriptions>
        ),
      },
      {
        label: '温度数据',
        key: '2',
        children: (
          <>
            <NewTitle renderOperate={<Button type="primary">导出</Button>}>
              <Form layout="inline">
                <Form.Item>
                  <DatePicker.RangePicker showTime style={{ width: 340 }} />
                </Form.Item>
                <Button type="primary" icon="search">
                  搜索
                </Button>
              </Form>
            </NewTitle>
            <Table columns={detailColumns} dataSource={[]} rowKey="id" pagination={false} />
          </>
        ),
      },
    ]
  }, [detailData])

  const onExport = () => {
    exportCadrRecord({
      ...filters,
    })
  }

  return (
    <Main>
      <FilterForm
        projectOptions={projectList}
        inOrOutShow
        showType3={false}
        form={filterForm}
        onSearch={handleSearch}
        onExport={onExport}
        exportLoading={exportLoading}
        allowClear={false}
      />
      <Table
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
      <Drawer title="详情" open={showDetail} width={960} onClose={() => setShowDetail(false)}>
        <Tabs items={items} />
      </Drawer>
    </Main>
  )
}
export default PassRecord
