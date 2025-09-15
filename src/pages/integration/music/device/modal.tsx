import { Modal, Select, Table } from '@/components'
import { useApi } from '@/hooks'
import { message } from 'antd'
import { useEffect, useState } from 'react'

const columns = [
  {
    key: 'musicName',
    title: '音乐名称',
  },
]

interface IProps {
  visible: boolean
  projectId?: number
  playModel: number
  onCancel?: VoidFunction
  onConfirm?: (ids: string[]) => void
}

const MusicInfoModal: React.FC<IProps> = ({
  visible,
  projectId,
  onCancel,
  onConfirm,
  playModel,
}) => {
  const {
    Music: { useMusicInfoApi },
  } = useApi('Integration')
  const { getMusicInfoPages, musicInfoPages, total, getMusicDirList, musicDirList } =
    useMusicInfoApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [dirName, setDirName] = useState<string>()

  useEffect(() => {
    if (projectId && visible) {
      getMusicDirList({ projectId })
    }
  }, [getMusicDirList, projectId, visible])

  useEffect(() => {
    if (!projectId || !visible) {
      return
    }
    getMusicInfoPages({
      ...page,
      projectId,
      dirName,
    })
  }, [dirName, getMusicInfoPages, page, projectId, visible])

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])

  const onSelect = (row: any, selected: boolean) => {
    console.log(row)
    if (playModel < 3) {
      setSelectedRowKeys([row.serverMusicId])
      return
    }
    if (selected) {
      setSelectedRowKeys((pre) => [...pre, row.serverMusicId])
    } else {
      setSelectedRowKeys((pre) => {
        return pre.filter((item) => item !== row.serverMusicId)
      })
    }
  }

  const onSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedRowKeys((pre) => {
        return [...new Set([...pre, ...musicInfoPages.map((item) => item.serverMusicId)])]
      })
    } else {
      const set = new Set(musicInfoPages.map((item) => item.serverMusicId))
      setSelectedRowKeys((pre) => {
        return pre.filter((item) => !set.has(item))
      })
    }
  }

  const onChangeDirName = (v: string) => {
    setDirName(v)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    if (!visible) {
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
      setDirName(undefined)
      setSelectedRowKeys([])
    }
  }, [visible])

  const onOk = () => {
    if (!selectedRowKeys.length) {
      message.info('请选择要播放的音乐')
      return
    }
    onConfirm?.(selectedRowKeys)
  }

  return (
    <Modal title="选择播放列表" width={800} visible={visible} onCancel={onCancel} onOk={onOk}>
      <Select
        placeholder="选择目录"
        options={musicDirList}
        style={{ width: 200, marginBottom: 16 }}
        value={dirName}
        onChange={onChangeDirName}
        allowClear
      />
      <Table
        rowKey="serverMusicId"
        scrollY={300}
        columns={columns}
        dataSource={musicInfoPages}
        total={total}
        pageSize={page.pageSize}
        current={page.pageNum}
        onPageChange={setPage}
        rowSelection={{
          type: playModel < 3 ? 'radio' : 'checkbox',
          onSelect,
          selectedRowKeys,
          onSelectAll,
          hideSelectAll: playModel < 3,
        }}
      />
    </Modal>
  )
}
export default MusicInfoModal
