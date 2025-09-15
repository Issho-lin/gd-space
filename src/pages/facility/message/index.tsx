import { Row, Checkbox, Collapse, Pagination, Empty } from 'antd'
import { SubTitle, NewTitle, Button } from '@/components'
import { useEffect, useState } from 'react'
import type { Message } from '@/api/facility'
// import { history } from 'umi'

import TaskItem from './taskItem'

import styles from './index.module.less'
import { useApi } from '@hooks'
import { useMessageStore } from '@store/message'
import Main from '@/layouts/main'
import { useModuleStore } from '@store/module'
// import { useModel } from 'umi'
const UserMessage: React.FC = () => {
  // const {
  //   // total,
  //   // messagePages,
  //   // unReadTotal,
  //   // unReadPages,
  //   setUnReadPages,
  //   setUnReadTotal,
  //   setMessagePages,
  //   // getUserMessagePages,
  //   // dispatchMessageStatus,
  //   // dispatchMessageAllRead,
  // } = useModel('useMessage')

  const {
    Message: { useUserMessageApi },
  } = useApi('Facility')
  const { dispatchMessageAllRead, dispatchMessageStatus } = useUserMessageApi()
  const {
    total,
    messagePages,
    unReadPages,
    unReadTotal,
    getUserMessagePages,
    setMessagePages,
    setUnReadPages,
    setUnReadTotal,
  } = useMessageStore()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [isChecked, setIsChecked] = useState(false)
  const [list, setList] = useState<Message.ResMessage[]>([])
  useEffect(() => {
    setList(
      (isChecked ? unReadPages : messagePages).slice(
        (page.pageNum - 1) * page.pageSize,
        page.pageNum * page.pageSize,
      ),
    )
  }, [isChecked, page, messagePages, unReadPages])

  // 全部标为已读
  const onTagChange = () => {
    dispatchMessageAllRead(() => {
      setUnReadPages([])
      setUnReadTotal(0)
      getUserMessagePages()
    })
  }
  // 消息详情
  // const messageDetail = (record: Message.ResMessage) => {
  //   if (!record.isRead) {
  //     dispatchMessageStatus(record.id, () => {
  //       setMessagePages((p) => p.map((i) => ({ ...i, isRead: record.id === i.id ? 1 : i.isRead })))
  //       setUnReadPages((p) => p.map((i) => ({ ...i, isRead: record.id === i.id ? 1 : i.isRead })))
  //     })
  //   }
  //   history.push(`/facilities/workOrder/pool/2?id=${record.workOrderId}`)
  // }
  const onOpenCollapse = (id: string | string[]) => {
    if (!id) return
    const _item = unReadPages.find((item) => item.id === (+id as number))
    if (!_item) return
    dispatchMessageStatus(_item.id, () => {
      setMessagePages(messagePages.map((i) => ({ ...i, isRead: _item.id === i.id ? 1 : i.isRead })))
      setUnReadPages(unReadPages.filter((i) => i.id !== _item.id))
      setUnReadTotal(unReadTotal - 1)
    })
  }

  const { hasSub } = useModuleStore()

  return (
    <Main style={hasSub ? {} : { marginTop: 20, height: 'calc(100vh - 90px)' }}>
      <NewTitle renderOperate={<SubTitle style={{ fontSize: 16 }}>收件箱</SubTitle>}>
        <Row align="middle">
          <Checkbox
            checked={isChecked}
            onChange={({ target: { checked } }) => {
              setIsChecked(checked)
              setPage({ pageNum: 1, pageSize: 10 })
            }}
          >
            仅显示未读消息
          </Checkbox>
          <Button type="primary" onClick={onTagChange}>
            全部标为已读
          </Button>
        </Row>
      </NewTitle>
      <div style={{ height: 'calc(100% - 100px)', marginBottom: '20px' }}>
        {list.length ? (
          <>
            <div className={styles.collapseBox}>
              <Collapse
                bordered={false}
                expandIconPosition={'right'}
                accordion={true}
                onChange={onOpenCollapse}
              >
                {list.map((item) => (
                  <Collapse.Panel
                    header={
                      <TaskItem title={item.title} isNew={!item.isRead} time={item.createTime} />
                    }
                    key={item.id}
                  >
                    <p style={{ marginLeft: '100px' }}>{item.content}</p>
                  </Collapse.Panel>
                ))}
              </Collapse>
            </div>
            <div className={styles.pagination}>
              <Pagination
                showSizeChanger
                current={page.pageNum}
                pageSize={page.pageSize}
                onChange={(pageNum, pageSize) => setPage({ pageNum, pageSize })}
                defaultCurrent={1}
                total={isChecked ? unReadTotal : total}
              />
            </div>
          </>
        ) : (
          <div className={styles.empty_box}>
            <Empty />
          </div>
        )}
      </div>
    </Main>
  )
}
export default UserMessage
