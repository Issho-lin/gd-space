import { Button, Loading, Search, Table, Modal, Empty } from '@/components'
import { Checkbox, message } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { manageColumns } from './const'
import { useApi, useColumn } from '@/hooks'
import styles from './manage.module.less'
// import { history } from 'umi'
import type { CheckboxValueType } from 'antd/lib/checkbox/Group'
import type { CheckboxChangeEvent } from 'antd/lib/checkbox'
import { useNavigate } from 'react-router-dom'
// import { requireImage } from '@/utils/tool'
const CheckboxGroup = Checkbox.Group

interface checkType {
  employeeCode: any
  label: string
  value: number
}
const PostManage: React.FC<{
  visible: boolean
  onCancel: () => void
  id?: number
  name?: string
  onSuccess?: () => void
}> = ({ visible, onCancel, id, name, onSuccess }) => {
  const {
    Post: { usePostEmployee },
  } = useApi('Facility')
  const {
    postEmployeeList,
    postEmployeeTotal,
    postEmployeeLoading,
    fetchPostEmployeeList,
    employeeList,
    employeeSearchList,
    employeeSearchLoading,
    fetchSearchEmployeeList,
    fetchEmployeeList,
    employeeRelPostList,
    employeeRelLoading,
    fetchEmployeeRelPostList,
    postEmployee,
    removeRelEmployee,
  } = usePostEmployee()

  const navigate = useNavigate()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    if (id) {
      fetchPostEmployeeList({ ...page, postId: id })
    }
  }, [fetchPostEmployeeList, id, page])

  const handleAction = useCallback(
    (type: string, record: any) => {
      if (type === 'undock' && id) {
        removeRelEmployee({ relId: record.id }, () => {
          fetchPostEmployeeList({ ...page, postId: id })
          onSuccess?.()
        })
      }
      if (type === 'overview') {
        navigate(`/setting/staff?mobile=${record.mobile}`)
      }
    },
    [fetchPostEmployeeList, id, navigate, onSuccess, page, removeRelEmployee],
  )

  const [columns] = useColumn({
    _columns: manageColumns,
    actions: ['undock', 'overview'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
  })

  const [userVisible, setUserVisible] = useState(false)

  const [inputValue, setInputValue] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()

  const [sourceData, setSourceData] = useState<checkType[]>([])
  const [sourceSelData, setSourceSelData] = useState<CheckboxValueType[]>([])
  const [targetData, setTargetData] = useState<checkType[]>([])
  const [targetSelData, setTargetSelData] = useState<CheckboxValueType[]>([])

  const [checkAll, setCheckAll] = useState(false)

  //回路列表
  useEffect(() => {
    if (userVisible) {
      fetchEmployeeList()
      fetchEmployeeRelPostList({ postId: id })
    }
  }, [fetchEmployeeList, fetchEmployeeRelPostList, id, userVisible])

  useEffect(() => {
    if (userVisible) {
      fetchSearchEmployeeList({ searchKey: searchKey })
    }
  }, [fetchSearchEmployeeList, searchKey, userVisible])

  //搜索
  useEffect(() => {
    if (employeeSearchList.length > 0) {
      const targetIdList = targetData?.map((item: any) => {
        return item.value
      })

      const sourse = employeeSearchList.filter((item: any) => !targetIdList.includes(item.value))
      setSourceData(sourse)
    }
  }, [employeeSearchList, targetData])

  //设置穿梭框两边回路列表
  useEffect(() => {
    const targetIdList = employeeRelPostList?.map((item: any) => {
      return item.value
    })

    const sourse = employeeList.filter((item: any) => !targetIdList.includes(item.value))
    const target = employeeRelPostList.filter((item: any) => targetIdList.includes(item.value))

    setSourceData(sourse)
    setTargetData(target)
  }, [employeeList, employeeRelPostList])

  //全选
  const onCheckAllChange = useCallback(
    (e: CheckboxChangeEvent) => {
      setCheckAll(e.target.checked)
      const ary = sourceData.map((item) => item.value)
      setSourceSelData(e.target.checked ? ary : [])
    },
    [sourceData],
  )

  const onSourceSelChange = useCallback(
    (list) => {
      setSourceSelData([...list]) //number[]

      //全选
      setCheckAll(list.length === sourceData?.length)
    },
    [sourceData],
  )

  const onTargetSelChange = useCallback((list) => {
    setTargetSelData([...list])
  }, [])

  //Target+ source-
  const handleTargetData = useCallback(() => {
    const ary = sourceData.filter((item) => !sourceSelData.includes(item.value))
    setSourceData([...ary])

    const sourceSelOption: any = sourceData.filter((item) => sourceSelData.includes(item.value))
    setTargetData([...sourceSelOption, ...targetData])

    setTargetSelData([])
    setSourceSelData([])
    setCheckAll(false)
  }, [sourceData, sourceSelData, targetData])

  //Target- source+
  const handleSourceData = useCallback(() => {
    setSearchKey('')
    setInputValue('')

    const ary = targetData.filter((item) => !targetSelData.includes(item.value))
    setTargetData([...ary])

    const targetSelOption: any = targetData.filter((item) => targetSelData.includes(item.value))
    setSourceData([...targetSelOption, ...sourceData])

    setTargetSelData([])
    setSourceSelData([])
  }, [sourceData, targetData, targetSelData])

  const clearTargetData = useCallback(() => {
    if (employeeList.length === 0) {
      return
    }
    setSourceData([...sourceData, ...targetData])
    setTargetData([])
    setTargetSelData([])
    setSourceSelData([])
  }, [employeeList.length, sourceData, targetData])

  const onUserCancel = useCallback(() => {
    setUserVisible(false)
    setSourceData([])
    setTargetData([])
    setTargetSelData([])
    setSourceSelData([])
    setSearchKey('')
    setInputValue('')
  }, [])

  //分配用户
  const onUserFinish = useCallback(() => {
    if (targetData?.length === 0) {
      message.info('请选择人员')
      return
    } else {
      console.log(targetData, 'targetData')

      const targetIdList = targetData?.map((item: any) => {
        return item.value
      })
      const employeeRel: any = targetData.map((item) => {
        return {
          employeeId: item.value,
          employeeName: item.label,
          employeeCode: item.employeeCode,
        }
      })

      //一开始选择得人员在提交时需传入relId
      employeeRelPostList.forEach((item: any) => {
        if (targetIdList.includes(item.value)) {
          employeeRel.filter((item1: any) => {
            if (item1.employeeId === item.value) {
              item1.relId = item.relId
            }
          })
        }
      })

      if (!id || !name) {
        return
      }

      postEmployee.run({ postId: id, postName: name, employeeRel }, () => {
        onUserCancel()
        fetchPostEmployeeList({ ...page, postId: id })
        onSuccess?.()
      })
    }
  }, [
    employeeRelPostList,
    fetchPostEmployeeList,
    id,
    name,
    onSuccess,
    onUserCancel,
    page,
    postEmployee,
    targetData,
  ])

  return (
    <>
      <Modal open={visible} title="用户信息" width={660} onCancel={onCancel} footer={null}>
        <div className={styles.postButton}>
          <Button
            type="primary"
            icon="add"
            style={{ marginBottom: 16 }}
            onClick={() => {
              setUserVisible(true)
            }}
          >
            分配用户
          </Button>
        </div>

        <Table
          columns={columns}
          dataSource={postEmployeeList}
          rowKey="id"
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          total={postEmployeeTotal}
          order
          loading={postEmployeeLoading}
        />
      </Modal>

      <Modal
        open={userVisible}
        title="选择人员"
        width={660}
        onCancel={onUserCancel}
        onOk={onUserFinish}
        confirmLoading={postEmployee.loading}
      >
        <div className={styles.transfer}>
          <div className={styles.top}>
            <div>
              <Checkbox
                onChange={onCheckAllChange}
                checked={checkAll}
                disabled={employeeList.length === 0}
              >
                全选
              </Checkbox>
            </div>
            <div
              onClick={clearTargetData}
              className={employeeList.length === 0 ? styles.disabled : ''}
            >
              清空
            </div>
          </div>

          <div className={styles.data}>
            <div className={styles.source}>
              <div className={styles.title}>选择人员</div>
              <Search
                placeholder="请输入姓名/工号"
                style={{ width: 190 }}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onSearch={setSearchKey}
                maxLength={30}
              />
              <CheckboxGroup
                options={sourceData}
                value={sourceSelData}
                onChange={onSourceSelChange}
              />

              {sourceData?.length === 0 && <Empty />}
              <Loading show={employeeSearchLoading} />
            </div>

            <div className={styles.target}>
              <div className={styles.title}>已选人员</div>
              <CheckboxGroup
                options={targetData}
                value={targetSelData}
                onChange={onTargetSelChange}
              />

              {targetData.length === 0 && <Empty />}
              <Loading show={employeeRelLoading} />
            </div>
            <div className={styles.operation}>
              <Button
                className={styles.toRight}
                disabled={sourceSelData.length === 0}
                onClick={handleTargetData}
              >
                &gt;
              </Button>
              <Button
                className={styles.toLeft}
                disabled={targetSelData.length === 0}
                onClick={handleSourceData}
              >
                &lt;
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
export default PostManage
