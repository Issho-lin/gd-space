import { Modal, Select, Table } from '@/components'
import { useApi } from '@/hooks'
import { Input, message, Row, Space } from 'antd'
import { useEffect, useMemo, useState } from 'react'

const columns = [
  {
    key: 'typeName',
    title: '消息类型',
  },
  {
    key: 'tempName',
    title: '通知模板名称',
  },
  {
    key: 'tempContent',
    title: '模板内容',
    ellipsis: true,
  },
]

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (id: number, item: any) => void
  defaultValue?: number
}

const MessageTemplate: React.FC<IP> = ({ visible, onCancel, onOk, defaultValue }) => {
  const { useWorkOrderOptApi } = useApi('Work')
  const {
    fetchWorkOrderTypeOpt,
    workOrderTypeOpt,
    fetchWorkOrderTemplateOpt,
    workOrderTemplateList,
  } = useWorkOrderOptApi()

  const [inputVal, setInputVal] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()
  const [typeCode, setTypeCode] = useState<string>()

  const [msgTemplateId, setMsgTemplateId] = useState<number[]>([])
  // const [selectedList, setSelectedList] = useState<typeof workOrderTemplateList>([])

  useEffect(() => {
    fetchWorkOrderTypeOpt({ businessType: 1 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    fetchWorkOrderTemplateOpt({ typeCode, businessType: 1 })
  }, [fetchWorkOrderTemplateOpt, typeCode])

  const dataSource = useMemo(() => {
    if (!searchKey) {
      return workOrderTemplateList
    }
    return workOrderTemplateList.filter(
      (item) => item.tempName.includes(searchKey) || item.tempContent.includes(searchKey),
    )
  }, [searchKey, workOrderTemplateList])

  const onSubmit = () => {
    if (!msgTemplateId.length) {
      message.info('请选择消息模板')
      return
    }
    onOk?.(
      msgTemplateId[0],
      dataSource.find((item) => item.id === msgTemplateId[0]),
    )
  }

  useEffect(() => {
    if (!visible) {
      setInputVal(undefined)
      setSearchKey(undefined)
      setTypeCode(undefined)
      setMsgTemplateId([])
      // setSelectedList([])
    }
  }, [visible])

  useEffect(() => {
    if (visible && defaultValue) {
      setMsgTemplateId([defaultValue])
    }
  }, [defaultValue, fetchWorkOrderTypeOpt, visible])

  return (
    <Modal
      forceRender={false}
      visible={visible}
      onCancel={onCancel}
      title="选择消息模板"
      width={860}
      onOk={onSubmit}
    >
      <Row style={{ marginBottom: 16 }}>
        <Space>
          <Input.Search
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onSearch={setSearchKey}
            style={{ width: 200 }}
            placeholder="输入关键字搜索"
          />
          <Select
            options={workOrderTypeOpt}
            value={typeCode}
            onChange={setTypeCode}
            style={{ width: 200 }}
            placeholder="选择消息类型"
          />
        </Space>
      </Row>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        rowSelection={{
          type: 'radio',
          onChange: (keys, rows) => {
            console.log(keys, rows)
            // setSelectedList(rows)
            setMsgTemplateId(keys as any)
          },
          selectedRowKeys: msgTemplateId,
        }}
      />
    </Modal>
  )
}
export default MessageTemplate
