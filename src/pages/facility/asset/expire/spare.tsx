import { Table } from '@/components'
import { useFilters } from '@/hooks'

const SpareParts: React.FC = () => {
  const [columns] = useFilters({
    _columns: [
      {
        key: '1',
        title: '物料编码',
      },
      {
        key: '2',
        title: '物料名称',
      },
      {
        key: '3',
        title: '规格',
      },
      {
        key: '4',
        title: '设备资产编号',
      },
      {
        key: '5',
        title: '操作人',
      },
      {
        key: '6',
        title: '最新更换时间',
      },
      {
        key: '7',
        title: '更换周期',
      },
      {
        key: '8',
        title: '需求数量',
      },
      {
        key: '9',
        title: '到期状态',
        filters: [],
      },
      {
        key: '10',
        title: '已使用时长',
      },
    ],
  })
  return (
    <>
      <Table columns={columns} dataSource={[]} />
    </>
  )
}
export default SpareParts
