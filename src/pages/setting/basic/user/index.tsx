/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-02 16:36:43
 * @Description: 个人中心
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { Form, Upload, Icon } from '@/components'
import { _formData } from './const'
import { Row, Col, message, Tag } from 'antd'
import { useApi } from '@/hooks'
import { withUpdatePass } from '@/hoc'
// import { useModel } from 'umi'
import styles from './index.module.less'
import { useUserStore } from '@store/user'
import { useTranslation } from 'react-i18next'
const UpdatePass = withUpdatePass(<a className={styles['update-pass']}>修改密码</a>)
const User: React.FC = () => {
  const { t } = useTranslation('basic')
  // const { userInfo, headPhoto, projectNames, roleNames, fetchUserInfo, setHeadPhoto } =
  //   useModel('useUser')
  const { userInfo, getUserInfo, updateHeadPhoto, roleNames, projectNames, headPhoto } =
    useUserStore()
  const { useDispatchUpdatePersonInfoApi } = useApi('User')
  const { dispatchUpdatePersonInfo } = useDispatchUpdatePersonInfoApi()
  const [isEdit, setIsEdit] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, forceupdate] = useReducer((x) => x + 1, 0)
  const [form] = Form.useForm()
  const handleEdit = useCallback(() => {
    setIsEdit(true)
  }, [])
  const handleConfirm = useCallback(() => {
    const realName = form.getFieldValue('realName')
    if (!realName) {
      message.info(t('$新昵称不能为空$'))
      return
    }
    dispatchUpdatePersonInfo(
      {
        realName,
      },
      () => {
        setIsEdit(false)
        getUserInfo()
      },
    )
  }, [form, dispatchUpdatePersonInfo, t, getUserInfo])
  const formData = useMemo(() => {
    return [
      {
        key: '1',
        field: isEdit ? 'INPUT' : 'TEXT',
        name: 'realName',
        label: t('$账号昵称$'),
        props: {
          suffix: !isEdit ? (
            <Icon name="editor" className={styles['editor-icon']} onClick={handleEdit} />
          ) : (
            <Icon name="confirm" className={styles['confirm-icon']} onClick={handleConfirm} />
          ),
        },
      },
      ..._formData,
    ]
  }, [handleConfirm, handleEdit, isEdit, t])
  const onUploadSuccess = useCallback(
    (v, url) => {
      if (v) {
        dispatchUpdatePersonInfo({
          headPhoto: v,
        })
      }
      updateHeadPhoto(url)
    },
    [dispatchUpdatePersonInfo, updateHeadPhoto],
  )
  useEffect(() => {
    // console.log(userInfo?.realName)
    form.setFieldsValue(userInfo)
    forceupdate()
  }, [form, userInfo])
  return (
    <Main>
      <div className={styles['user-center']}>
        <h3 className={styles.title}>{t('$基本信息$')}</h3>
        <Row>
          <Col
            style={{
              marginRight: 74,
            }}
          >
            <Upload
              size={102}
              className={styles['avatar-uploader']}
              imgUrl={headPhoto}
              noSurvey={true}
              onSuccess={onUploadSuccess}
            />
          </Col>
          <Col span={18}>
            <Form
              form={form}
              data={formData}
              labelAlign="left"
              row={{
                gutter: 24,
              }}
              col={{
                span: 12,
              }}
              width={800}
              layout={{
                labelCol: {
                  span: 6,
                },
                wrapperCol: {
                  span: 18,
                },
              }}
            />
          </Col>
        </Row>
        <h3 className={styles.title}>{t('$安全设置$')}</h3>
        <Row>
          <span className={styles['pass-label']}>{t('$密码$')}</span>
          <span>********</span>
          <UpdatePass />
        </Row>

        <Row>
          <Col span={12}>
            <h3 className={styles.title}>{t('$我的角色$')}</h3>
            <ul className={styles.list}>
              {roleNames.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Tag key={index} className={styles.item}>
                  {item}
                </Tag>
              ))}
            </ul>
          </Col>
          <Col span={12}>
            <h3 className={styles.title}>{t('$我的项目$')}</h3>
            <ul className={styles.list}>
              {projectNames.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Tag key={index} className={styles.item}>
                  {item}
                </Tag>
              ))}
            </ul>
          </Col>
        </Row>
      </div>
    </Main>
  )
}
export default User
