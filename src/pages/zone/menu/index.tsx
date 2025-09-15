import Layout from '@/layouts/detail'
import { Button, ButtonSeries, FuncButton, SelectWithCache } from '@components'
import styles from './index.module.less'
import { Checkbox, Row, Form } from 'antd'
import AuthMenuTree from '@/pages/setting/system/role/menu'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'

const MenuAuthConfig: React.FC = () => {
  const projectList = useProjectStore((state) => state.projectList)

  const [form] = Form.useForm()

  const projectId = Form.useWatch('projectId', form)

  const {
    ZoneMenu: { useAppletMenuApi },
  } = useApi('Zone')
  const { getAuthAppletMenu, appAuthRes, allAppResIds, saveAuthAppletMenu, loading } =
    useAppletMenuApi()

  const [checkedAppRes, setCheckedAppRes] = useState<any>([])
  const [appIndeterminate, setAppIndeterminate] = useState(false)
  const [appCheckAll, setAppCheckAll] = useState(false)

  const [isEdit, setIsEdit] = useState(false)

  const getData = useCallback(async () => {
    if (!projectId) {
      return
    }
    const res = await getAuthAppletMenu({ projectId })
    setCheckedAppRes(res)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    getData()
  }, [getData])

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

  const onFinish = (data: any) => {
    saveAuthAppletMenu(data).then(() => {
      setIsEdit(false)
    })
  }

  return (
    <Layout
      mode="submit"
      title="应用权限配置"
      renderButton={
        <FuncButton
          code={['edit']}
          render={{
            edit: isEdit ? (
              <ButtonSeries>
                <Button onClick={() => setIsEdit(false)}>取消</Button>
                <Button
                  type="primary"
                  icon="submit"
                  onClick={() => form.submit()}
                  loading={loading}
                >
                  保存
                </Button>
              </ButtonSeries>
            ) : (
              <Button type="primary" icon="edit" onClick={() => setIsEdit(true)}>
                编辑
              </Button>
            ),
          }}
        />
      }
    >
      <Form
        style={{ padding: '40px 0' }}
        labelCol={{ span: 2 }}
        wrapperCol={{ span: 20 }}
        onFinish={onFinish}
        form={form}
      >
        <Form.Item label="授权项目" name="projectId" required={isEdit}>
          <SelectWithCache
            resetStyle
            initValue
            cacheKey="zone_project"
            options={projectList}
            style={{ width: 500 }}
            placeholder="请选择授权项目"
          />
        </Form.Item>
        <Form.Item label="授权菜单" required={isEdit}>
          <Row className={styles.menu}>
            <div className={styles.menu_right}>
              <h3 className={styles.title}>
                小程序菜单
                {isEdit && (
                  <Checkbox
                    indeterminate={appIndeterminate}
                    checked={appCheckAll}
                    onChange={onAppCheckAllChange}
                    className="check_all_with_table"
                    disabled={!allAppResIds.length}
                  >
                    全选
                  </Checkbox>
                )}
              </h3>
              <div className={styles.main}>
                <Form.Item name="resIds" noStyle>
                  <AuthMenuTree
                    treeData={appAuthRes}
                    checkedKeys={checkedAppRes}
                    onCheck={isEdit ? setCheckedAppRes : undefined}
                  />
                </Form.Item>
              </div>
            </div>
          </Row>
        </Form.Item>
      </Form>
    </Layout>
  )
}
export default MenuAuthConfig
