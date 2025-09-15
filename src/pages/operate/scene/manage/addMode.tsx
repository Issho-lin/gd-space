import { Button, Modal, Table } from '@/components'
import { Input, message } from 'antd'
import React, { useEffect, useState } from 'react'
// import { history } from 'umi'
import { templateColumns } from './const'
import styles from './addMode.module.less'
import { useApi } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import cx from 'classnames'

interface IP {
  visible: boolean
  projectId?: number
  onCancel?: () => void
}

const SelectAddMode: React.FC<IP> = ({ visible, onCancel, projectId }) => {
  const navigate = useNavigate()
  // 选择场景模板弹窗显示标记
  const [showTemplate, setShowTemplate] = useState(false)
  const [bool, setBool] = useState<boolean>(false)
  // 点击选择场景模板
  const onSelectTemplate = () => {
    setShowTemplate(true)
  }
  // 模板表格选择的key
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  //   确认选择模板
  const onConfirmSelect = () => {
    if (!selectedRowKeys.length) {
      message.info('请选择场景模板')
      return
    }
    console.log(selectedRowKeys)
    setShowTemplate(false)
    onCancel?.()
    navigate(location.pathname + `/4?projectId=${projectId}&tempId=${selectedRowKeys[0]}`)
  }
  // 搜索框绑定值
  const [searchVal, setSearchVal] = useState<string>()
  // 查询参数
  const [searchKey, setSearchKey] = useState<string>()
  // 分页参数
  const [pageNum, setPageNum] = useState(1)
  // 点击搜索
  const onSearch = () => {
    setSearchKey(searchVal)
  }
  // 场景模板
  const { useSceneTemplateApi } = useApi('Scene')
  const { fetchSceneTemplateList, templateList, total, loading } = useSceneTemplateApi()
  // 模板列表查询
  useEffect(() => {
    fetchSceneTemplateList({
      searchKey,
      pageNum,
      sceneStatus: 1,
      pageSize: 10,
    })
  }, [fetchSceneTemplateList, pageNum, searchKey])

  // 关闭模板选择，重置数据
  useEffect(() => {
    if (!showTemplate) {
      setSelectedRowKeys([])
      setSearchKey(undefined)
      setSearchVal(undefined)
    }
  }, [showTemplate])

  // 点击创建新场景
  const onCreateNewScene = () => {
    navigate(location.pathname + `/1?projectId=${projectId}`)
  }

  const onCreate = () => {
    if (bool) {
      onSelectTemplate()
    } else {
      onCreateNewScene()
    }
  }
  return (
    <>
      <Modal title="创建场景" open={visible} onCancel={onCancel} onOk={onCreate}>
        <div className={styles['create-group']}>
          <div
            className={cx(styles['create-card'], { [styles['create-card-active']]: !bool })}
            onClick={() => setBool(false)}
          >
            <i className="iconfont icon-createInit" style={{ fontSize: 40 }} />
            创建新场景
          </div>
          <div
            className={cx(styles['create-card'], { [styles['create-card-active']]: bool })}
            onClick={() => setBool(true)}
          >
            <i className="iconfont icon-template" style={{ fontSize: 40 }} />
            选择场景模板
          </div>
        </div>
      </Modal>
      <Modal
        title="选择模板"
        width={680}
        open={showTemplate}
        onOk={onConfirmSelect}
        onCancel={() => setShowTemplate(false)}
      >
        <div className={styles.search}>
          <Input
            style={{ width: 180 }}
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
        </div>
        <Table
          rowKey="id"
          columns={templateColumns}
          dataSource={templateList}
          total={total}
          loading={loading}
          current={pageNum}
          pageSize={10}
          onChange={setPageNum as any}
          rowSelection={{
            type: 'radio',
            onChange: setSelectedRowKeys,
            selectedRowKeys,
          }}
        />
      </Modal>
    </>
  )
}

export default SelectAddMode
