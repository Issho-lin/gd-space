import { useColumn } from '@/hooks'
import TaskItem from './taskItem'
import type { Message } from '@/api/facility'
export function useColumns() {
  const _columns = [
    {
      key: 'title',
      ellipsis: true,
      title: '',
      render: (title: string, record: Message.ResMessage) => {
        return <TaskItem title={title} isNew={!record.isRead} />
      },
    },
    {
      key: 'createTime',
      align: 'right',
      title: '',
      ellipsis: true,
    },
  ]
  const [columns] = useColumn({
    _columns: _columns,
    actions: [],
    width: 180,
    fixed: 'right',
  })
  return [columns]
}
