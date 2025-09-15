/*
 * @Author: linqibin
 * @Date: 2024-09-23 10:58:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-05 10:02:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { Button, FuncButton, NewTitle, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import { adminColumns } from '../const'
// import AddModal from './add'
import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import PersonSelectModal from '@/pages/zone/components/PersonSelect/modal'

const StadiumAdmin: React.FC = () => {
  const {
    ZoneEmployee: { useEmployeeList },
  } = useApi('Zone')
  const { getEmployeeList, loading, employeeList, deleteAdmin } = useEmployeeList()

  const params = useParams<{ id: string }>()

  const getList = useCallback(() => {
    if (!params.id) {
      return
    }
    getEmployeeList({ enterpriseId: +params.id, addAdmin: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id])

  useEffect(() => {
    getList()
  }, [getList])

  const [showAdd, setShowAdd] = useState(false)

  const onAdd = () => {
    setShowAdd(true)
  }

  const onAction = async (type: string, record: (typeof employeeList)[0]) => {
    if (type === 'delete') {
      const code = await deleteAdmin({ id: record.id })
      if (code === 200) {
        getList()
      }
    }
  }

  const [columns] = useColumn({
    _columns: adminColumns,
    actions: ['delete'],
    width: 120,
    fixed: 'right',
    onClick: onAction,
  })

  const onSubmit = (rows) => {
    console.log(rows)
    // saveAdmin({ employeeList: rows }, () => {
    //   setShowAdd(false)
    //   getList()
    // })
  }

  return (
    <Layout title="管理员">
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  添加管理员
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        order
        columns={columns}
        dataSource={employeeList}
        rowKey="id"
        loading={loading}
        pagination={false}
      />
      <PersonSelectModal
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        projectId={100944}
        onChange={onSubmit}
        withPost={false}
      />
    </Layout>
  )
}
export default StadiumAdmin
