/*
 * @Author: linqibin
 * @Date: 2024-03-18 16:48:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-27 09:28:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { Form, TreeWithOutParentAndChild } from '@components'
import { useApi } from '@hooks'
import { Checkbox, Input, Row, TreeSelect } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import AuthMenuTree from './menu'
import styles from './auth.module.less'

const AuthRole: React.FC = () => {
  const params = useParams()
  const { useRoleApi } = useApi('Role')
  const {
    fetchRoleAuthRes,
    authOrg,
    fetchRoleAuthProject,
    authProj,
    authRes,
    appAuthRes,
    dispatchAddOrUpdateRole,
    confirmLoading,
    allResIds,
    allAppResIds,
  } = useRoleApi()

  useEffect(() => {
    if (!params.id) return
    if (params.id === '0') {
      fetchRoleAuthRes()
    }
  }, [fetchRoleAuthRes, params.id])

  const [form] = Form.useForm()

  const navigate = useNavigate()

  const handleOrgTreeSelect = useCallback(
    async (keys: string[]) => {
      if (!params.id) return
      if (Array.isArray(keys) && keys.length > 0) {
        const res = await fetchRoleAuthProject({
          orgIds: keys.map((item: any) => item.value),
          roleId: +params.id,
        })
        form.setFieldsValue({
          projectIds: res?.projectIds,
        })
      } else {
        form.setFieldsValue({
          projectIds: [],
        })
      }
    },
    [fetchRoleAuthProject, form, params.id],
  )

  const [checkedRes, setCheckedRes] = useState<any>([])
  const [checkedAppRes, setCheckedAppRes] = useState<any>([])

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      if (checked) {
        setCheckedRes(allResIds)
      } else {
        setCheckedRes([])
      }
    },
    [allResIds],
  )

  useEffect(() => {
    if (allResIds.length > 0) {
      setIndeterminate(!!checkedRes.length && checkedRes.length < allResIds.length)
      setCheckAll(checkedRes.length === allResIds.length)
    } else {
      setIndeterminate(false)
      setCheckAll(false)
    }
  }, [allResIds.length, checkedRes.length])

  const [appIndeterminate, setAppIndeterminate] = useState(false)
  const [appCheckAll, setAppCheckAll] = useState(false)

  const onAppCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      if (checked) {
        setCheckedAppRes(allAppResIds)
      } else {
        setCheckedAppRes([])
      }
    },
    [allAppResIds],
  )

  useEffect(() => {
    if (allAppResIds.length > 0) {
      setAppIndeterminate(!!checkedAppRes.length && checkedAppRes.length < allAppResIds.length)
      setAppCheckAll(checkedAppRes.length === allAppResIds.length)
    } else {
      setAppIndeterminate(false)
      setAppCheckAll(false)
    }
  }, [allAppResIds.length, checkedAppRes.length])

  const getItemData = useCallback(async () => {
    if (!history.state.usr || !params.id) {
      return
    }
    const res = await fetchRoleAuthRes({
      roleId: +params.id,
    })
    console.log(res)
    setCheckedRes(res?.resIds)
    setCheckedAppRes(res?.appResIds)

    const record = history.state.usr

    form.setFieldsValue({
      roleName: record.roleName,
      remarks: record.remarks,
      organIds: res?.organIds,
      resIds: res?.resIds,
    })
    if (res && Array.isArray(res.organIds) && res.organIds.length > 0) {
      const projects = await fetchRoleAuthProject({
        roleId: record.roleId,
        orgIds: res?.organIds.map((item) => item.value),
      })
      form.setFieldsValue({
        projectIds: projects?.projectIds,
      })
    }
  }, [fetchRoleAuthProject, fetchRoleAuthRes, form, params.id])

  useEffect(() => {
    getItemData()
  }, [getItemData])

  const onFinish = useCallback(
    (values) => {
      console.log(values, form.getFieldValue('resIds'))
      if (!params.id) return
      dispatchAddOrUpdateRole(
        {
          ...values,
          roleId: params.id === '0' ? undefined : +params.id,
          organIds: values.organIds.map((item: { value: number }) => item.value),
        },
        () => {
          navigate(-1)
        },
      )
    },
    [dispatchAddOrUpdateRole, form, navigate, params.id],
  )

  return (
    <Layout
      title="角色授权"
      mode="submit"
      onSubmit={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        style={{ padding: '40px 0' }}
        layout={{ labelCol: { span: 2 }, wrapperCol: { span: 16 } }}
        onFinish={onFinish}
        form={form}
      >
        <Form.Item name="roleName" label="角色名称" rules={[{ required: true }]}>
          <Input autoComplete="off" placeholder="请输入角色名称" style={{ width: 500 }} />
        </Form.Item>
        <Form.Item
          label="授权机构"
          name="organIds"
          rules={[{ required: true, message: '请选择授权机构' }]}
        >
          <TreeWithOutParentAndChild
            treeData={authOrg}
            placeholder="请选择授权机构"
            onChange={handleOrgTreeSelect}
            style={{ width: 500 }}
          />
        </Form.Item>
        <Form.Item label="授权项目" name="projectIds">
          <TreeSelect
            treeData={authProj}
            style={{ width: 500 }}
            placeholder="请选择授权项目"
            treeCheckable
          />
        </Form.Item>
        <Form.Item label="授权菜单">
          <Row className={styles.menu}>
            <div className={styles.menu_left}>
              <h3 className={styles.title}>
                PC端菜单
                <Checkbox
                  indeterminate={indeterminate}
                  checked={checkAll}
                  onChange={onCheckAllChange}
                  className="check_all_with_table"
                  disabled={!allResIds.length}
                >
                  全选
                </Checkbox>
              </h3>
              <div className={styles.main}>
                <Form.Item name="resIds" noStyle>
                  <AuthMenuTree
                    treeData={authRes}
                    checkedKeys={checkedRes}
                    onCheck={setCheckedRes}
                  />
                </Form.Item>
              </div>
            </div>
            <div className={styles.menu_right}>
              <h3 className={styles.title}>
                移动端菜单
                <Checkbox
                  indeterminate={appIndeterminate}
                  checked={appCheckAll}
                  onChange={onAppCheckAllChange}
                  className="check_all_with_table"
                  disabled={!allAppResIds.length}
                >
                  全选
                </Checkbox>
              </h3>
              <div className={styles.main}>
                <Form.Item name="appResIds" noStyle>
                  <AuthMenuTree
                    treeData={appAuthRes}
                    checkedKeys={checkedAppRes}
                    onCheck={setCheckedAppRes}
                  />
                </Form.Item>
              </div>
            </div>
          </Row>
        </Form.Item>
        <Form.Item label="备注" name="remarks">
          <Input.TextArea rows={4} placeholder="请输入备注" style={{ width: 500 }} />
        </Form.Item>
      </Form>
    </Layout>
  )
}
export default AuthRole
