/*
 * @Author: linqibin
 * @Date: 2023-02-08 10:12:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:23:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
// import { devColumns } from './const'
import DeviceTree from './deviceTree'
import { useApi } from '@/hooks'
import styles from './batchPlay.module.less'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Checkbox, Select, message } from 'antd'
import {
  DSP_PLAY_MODEL_OPTIONS,
  BL_PLAY_MODEL_OPTIONS,
  TY_PLAY_MODEL_OPTIONS,
  PRODUCT_CODE_ENUM,
} from './const'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  categoryIds?: string
  projectId?: number
  confirmLoading: boolean
}

const columns = [
  {
    key: 'musicName',
    title: '音乐名称',
  },
  {
    key: 'serverMusicId',
    title: '音乐ID',
  },
  {
    key: 'dirName',
    title: '播放目录',
  },
]

const BatchPlayModal: React.FC<IP> = ({ visible, onCancel, projectId, onOk, confirmLoading }) => {
  const {
    Music: { useMusicInfoApi, useMusicProductApi },
  } = useApi('Integration')
  const {
    getMusicInfoPages,
    musicInfoPages,
    total,
    getMusicDirList,
    musicDirList,
    allKeys,
    loading,
  } = useMusicInfoApi()

  const { getMusicProductList, musicProductOptions } = useMusicProductApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [dirName, setDirName] = useState<string>()
  const [searchDirName, setSearchDirName] = useState<string>()

  const [playModel, setPlayModel] = useState<number>()

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const [productId, setProductId] = useState<number>()
  const [productCode, setProductCode] = useState<string>()
  const [gatewayId, setGatewayId] = useState<string>()

  const synFile = useRef<number>(1)

  useEffect(() => {
    if (musicProductOptions.length) {
      setProductId(musicProductOptions[0].value)
      setProductCode(musicProductOptions[0].code)
      setGatewayId(musicProductOptions[0].extra)
    }
  }, [musicProductOptions])

  const onSearch = () => {
    if (searchDirName !== dirName) {
      setSelectedKeys([])
    }
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    setSearchDirName(dirName)
  }

  useEffect(() => {
    if (projectId && visible && gatewayId) {
      getMusicDirList({ projectId, gatewayId })
    }
  }, [gatewayId, getMusicDirList, projectId, visible])

  useEffect(() => {
    if (projectId && visible) {
      getMusicProductList({ projectId, subCategoryId: 'sub_background_music' })
    }
  }, [getMusicProductList, projectId, visible])

  useEffect(() => {
    if (!projectId || !visible || !gatewayId) {
      return
    }
    getMusicInfoPages({
      ...page,
      projectId,
      dirName: searchDirName,
      gatewayId,
      synFile: synFile.current === 1 ? synFile.current : undefined,
    }).then(() => (synFile.current = 0))
  }, [searchDirName, getMusicInfoPages, page, projectId, visible, gatewayId])

  const [treeCheckedKeys, setTreeCheckedKeys] = useState<string[]>([])

  const onTreeCheck = useCallback((keys: string[]) => {
    console.log(keys)
    setTreeCheckedKeys(keys)
  }, [])

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      if (checked) {
        setSelectedKeys(allKeys)
      } else {
        setSelectedKeys([])
      }
    },
    [allKeys],
  )

  useEffect(() => {
    if (allKeys.length > 0) {
      setIndeterminate(!!selectedKeys.length && selectedKeys.length < allKeys.length)
      setCheckAll(selectedKeys.length === allKeys.length)
    } else {
      setIndeterminate(false)
      setCheckAll(false)
    }
  }, [allKeys.length, selectedKeys.length])

  useEffect(() => {
    if (!visible) {
      synFile.current = 1
      setPlayModel(undefined)
      setDirName(undefined)
      setSearchDirName(undefined)
      setSelectedKeys([])
      setTreeCheckedKeys([])
      setProductId(undefined)
      setProductCode(undefined)
      setGatewayId(undefined)
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
    }
  }, [visible])

  const handleOk = useCallback(() => {
    const deviceIds = treeCheckedKeys
      .filter((item) => item.startsWith('device-'))
      .map((item) => item.replace('device-', ''))
    if (!deviceIds.length) {
      message.info('请选择设备')
      return
    }
    if (!selectedKeys.length) {
      message.info('请选择要播放的音乐列表')
      return
    }
    if (typeof playModel !== 'number') {
      message.info('请选择播放类型')
      return
    }
    onOk?.({
      deviceIds,
      musicIds: selectedKeys,
      playModel,
      gatewayId,
    })
  }, [gatewayId, onOk, playModel, selectedKeys, treeCheckedKeys])

  const playModelOptions = useMemo(() => {
    if (productCode === PRODUCT_CODE_ENUM.DISHIPU) {
      return DSP_PLAY_MODEL_OPTIONS
    } else if (productCode === PRODUCT_CODE_ENUM.TIANYIN) {
      return TY_PLAY_MODEL_OPTIONS
    } else if (productCode === PRODUCT_CODE_ENUM.BAOLUN) {
      return BL_PLAY_MODEL_OPTIONS
    } else {
      return []
    }
  }, [productCode])

  const onChangeProduct = (v: number, option: (typeof musicProductOptions)[0]) => {
    console.log(option)
    setProductId(v)
    setProductCode(option.code)
    setGatewayId(option.extra)
    setPlayModel(undefined)
    setSelectedKeys([])
    setTreeCheckedKeys([])
    setDirName(undefined)
    setSearchDirName(undefined)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const isMultiple = useMemo(() => {
    return (
      (productCode === PRODUCT_CODE_ENUM.DISHIPU && Number(playModel) > 2) ||
      productCode === PRODUCT_CODE_ENUM.TIANYIN ||
      productCode === PRODUCT_CODE_ENUM.BAOLUN
    )
  }, [playModel, productCode])

  return (
    <Modal
      width={1100}
      title="选择批量播放"
      open={visible}
      confirmLoading={confirmLoading}
      onCancel={onCancel}
      onOk={handleOk}
      centered
    >
      <div className={styles.content}>
        <div className={styles.left}>
          {/* <div className={styles.title}>选择设备</div> */}
          <div className={styles.title}>
            <Select
              placeholder="选择产品"
              options={musicProductOptions}
              showSearch
              optionFilterProp="label"
              style={{ width: '100%' }}
              value={productId}
              onChange={onChangeProduct as any}
            />
          </div>
          <div className={styles.scrollview}>
            <DeviceTree
              onCheck={onTreeCheck}
              checkedKeys={treeCheckedKeys}
              parentSelect={false}
              projectId={projectId}
              productId={productId}
            />
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <div className={styles.play_type}>
              <label>
                <span className={styles.required}>*</span> 选择播放类型：
              </label>
              <Select
                style={{ width: 180 }}
                value={playModel}
                onChange={setPlayModel}
                options={playModelOptions}
                placeholder="选择播放类型"
              />
            </div>
            {/* <h3 className={styles.title}>选择要关联的设备</h3> */}
            {/* <Input.Search
              placeholder="请输入设备名称"
              onSearch={setSearchKey}
              enterButton
              style={{ width: 240 }}
            /> */}
            <div className={styles['input-group']}>
              <Select
                placeholder="选择目录搜索"
                options={musicDirList}
                style={{ width: 200 }}
                value={dirName}
                onChange={setDirName}
                allowClear
              />
              <Button type="primary" icon="search" onClick={onSearch}>
                搜索
              </Button>
            </div>
          </div>
          <div className={styles.table_check_box_container}>
            {isMultiple && (
              <Checkbox
                indeterminate={indeterminate}
                checked={checkAll}
                onChange={onCheckAllChange}
                className={styles.check_all_with_table}
                disabled={!allKeys.length}
              />
            )}
            <Table
              rowKey="serverMusicId"
              columns={columns}
              dataSource={musicInfoPages}
              total={total}
              current={page.pageNum}
              pageSize={page.pageSize}
              onPageChange={setPage}
              rowSelection={{
                type: isMultiple ? 'checkbox' : 'radio',
                hideSelectAll: true,
                selectedRowKeys: selectedKeys,
                onSelect: (row, checked) => {
                  console.log(row, checked)
                  if (!isMultiple) {
                    setSelectedKeys([row.serverMusicId])
                    return
                  }
                  if (checked) {
                    setSelectedKeys((pre) => [...pre, row.serverMusicId])
                  } else {
                    setSelectedKeys((pre) => pre.filter((k) => k !== row.serverMusicId))
                  }
                },
              }}
              scrollY={300}
              loading={loading}
            />
            {musicInfoPages?.length > 0 && (
              <div className={styles.tip}>
                已选择 <span className={styles.num}>{selectedKeys.length}</span> 项
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
export default BatchPlayModal
