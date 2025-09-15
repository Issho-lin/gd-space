/*
 * @Author: liuyue
 * @Date: 2022-02-24 14:48:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-19 17:07:04
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Drawer, Button, FuncButton, TdWithCopy, Modal } from '@/components'
import { Col, Row } from 'antd'
import styles from './parkDetail.module.less'
import cx from 'classnames'
import { detailTopInfo } from './const'
import { useResize } from '@/hooks'

export const ParkDetail: React.FC<{
  visible?: boolean
  onClose?: () => void
  parkInfo: any
  onUndock?: (id: number) => void
  onEdit?: () => void
}> = ({ visible, onClose, parkInfo, onUndock, onEdit }) => {
  const [size] = useResize()

  const { province, city, district, id } = parkInfo
  const addressName = province + (city ? city : '') + (district ? district : '')
  parkInfo.addressName = addressName
  // const [pageIdx, setPageIdx] = useState(1)
  // const [columns, setColumns] = useState(detailColumns[defaultActiveLot])

  // const [searchKey, setSearchKey] = useState('')
  // const [searchVal, setSearchVal] = useState('')

  // const [tab, setTab] = useState<any>(defaultActiveLot)

  // const { useParkDetailAPi } = useApi('ParkLot')
  // const { fetchParkDetailList } = useParkDetailAPi() //停车场列表

  //列表list构建 查询 操作
  // const fetchList = useCallback(() => {
  //   fetchParkDetailList(
  //     {
  //       pageNum: pageIdx,
  //       pageSize: 10,
  //       searchKey,
  //       projectId,
  //       parkId: id,
  //     },
  //     tab,
  //   )
  // }, [fetchParkDetailList, pageIdx, searchKey, projectId, id, tab])

  // useEffect(() => {
  //   if (visible) fetchList()
  // }, [fetchList, columns, visible])

  // useEffect(() => {
  //   if (!visible) {
  //     //关闭时重置
  //     setTab(defaultActiveLot)
  //     setColumns(detailColumns[defaultActiveLot])
  //     setPageIdx(1)
  //     // setSearchVal('')
  //     setSearchKey('')
  //   }
  // }, [visible])

  const [modal, contextHolder] = Modal.useModal()

  return (
    <>
      <Drawer
        open={visible}
        width={930}
        onClose={onClose}
        forceRender
        title="车场详情"
        zIndex={998}
      >
        <div className={styles['park-detail']}>
          <div className={styles.title}>
            <h3>{parkInfo.parkName}</h3>

            <div style={{ display: 'flex', right: '0px', top: '-3px', position: 'absolute' }}>
              <FuncButton
                code={['edit', 'delete']}
                render={{
                  edit: (
                    <Button icon="edit" type="primary" onClick={() => onEdit?.()}>
                      编辑
                    </Button>
                  ),
                  delete: (
                    <Button
                      icon="delete"
                      onClick={() => {
                        modal.confirm({
                          title: `是否删除${parkInfo.parkName}?`,
                          centered: true,
                          onOk: () => onUndock?.(id),
                        })
                      }}
                    >
                      删除
                    </Button>
                  ),
                }}
              />
            </div>
          </div>
          {contextHolder}
          <div className={styles.content}>
            <div className={styles.info}>
              <Row gutter={[16, 14]}>
                {detailTopInfo?.map((o: any) => (
                  <Col className="gutter-row" span={8} key={o.value}>
                    <span className={styles.label}>{o.label}：</span>
                    <div className={cx(styles.value, size < 1950 ? styles.ellipsis : '')}>
                      <TdWithCopy>{parkInfo[o.value] || '--'}</TdWithCopy>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </div>

          {/* <Tabs defaultActiveKey={tab} activeKey={tab} onTabClick={onChangeTabs}>
            {detailLot?.map((o: any) => (
              <Tabs.TabPane tab={o.tab} key={o.key}>
                <Search
                  style={{ width: 248, marginBottom: '13px' }}
                  placeholder={placeholderVal[tab]}
                  onSearch={handleSearch}
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                />
                <Table
                  columns={columns}
                  dataSource={ParkDetailList}
                  total={total}
                  current={pageIdx}
                  // @ts-ignore
                  onChange={setPageIdx}
                  rowKey={(record) => record[detailtabKey[tab]]}
                  loading={loading}
                />
              </Tabs.TabPane>
            ))}
          </Tabs> */}
        </div>
      </Drawer>
    </>
  )
}
