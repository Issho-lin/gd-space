import { PreviewImg } from '@components'
import dayjs from 'dayjs'

export const _columns = [
  { key: 'projectName', title: '项目名称', ellipsis: true },
  { key: 'projectAddress', title: '项目地址', ellipsis: true },
  {
    key: 'projectMapUrl',
    title: '项目平面图',
    render: (v: string, record: any) => {
      return <PreviewImg src={record.imagePath + v} />
    },
  },
  { key: 'creator', title: '创建人' },
  {
    key: 'creatorTime',
    title: '创建时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]
