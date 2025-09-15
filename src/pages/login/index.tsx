/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 16:27:18
 * @Description: 登录
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Form, Icon } from '@/components'
import { Button, Checkbox, ConfigProvider, Input, theme } from 'antd'
import md5 from 'md5'
import { useApi } from '@/hooks'
import Cache from '@/utils/cache'
import { AES } from '@/utils/crypto'
// import { useModel } from 'umi'
import styles from './index.module.less'
import type { FormDataType } from '@/components/form/type'
import { useSubMenuStore } from '@store/menu'
import { Light, LightComponents } from '@/theme'
import { useTranslation } from 'react-i18next'
const FormData: FormDataType[] = [
  {
    key: '1',
    field: 'INPUT',
    name: 'username',
    label: '用户名',
    props: {
      prefix: <Icon name="phone" size={18} color="#CBCBCB" />,
    },
    style: {
      height: 47,
      borderRadius: 4,
    },
  },
  {
    key: '2',
    field: 'INPUT.PASSWORD',
    name: 'password',
    label: '密码',
    props: {
      prefix: <Icon name="password1" size={18} color="#CBCBCB" />,
    },
    style: {
      height: 47,
      borderRadius: 4,
    },
  },
]
const Login: React.FC = () => {
  const { t } = useTranslation('login')
  const [form] = Form.useForm()
  const setSubMenu = useSubMenuStore((state) => state.setSubMenu)
  const { useLogin } = useApi('Login')
  const { login, loginCode, img, uuId, loading } = useLogin()
  const [isRemember, setIsRemember] = useState(() => {
    return !!Cache.get('pass')
  })
  const onFinish = useCallback(
    (values: { username: string; password: string; imageCode: string }) => {
      const { username, password, imageCode } = values
      if (isRemember) {
        Cache.set('pass', {
          username: username.trim(),
          password: AES.encrypt(password.trim()),
        })
      }
      login({
        username: username.trim(),
        access: md5(password.trim()).toUpperCase(),
        uuId,
        imageCode,
      })
    },
    [isRemember, login, uuId],
  )
  useEffect(() => {
    const pass = Cache.get('pass')
    if (pass) {
      form.setFieldsValue({
        username: pass.username,
        password: AES.decrypt(pass.password),
      })
    }
  }, [form])
  useEffect(() => {
    if (!isRemember) {
      Cache.remove('pass')
    }
  }, [isRemember])
  useEffect(() => {
    Cache.clear()
  }, [])
  useEffect(() => {
    setSubMenu([])
  }, [setSubMenu])
  useEffect(() => {
    loginCode()
  }, [loginCode])
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: Light,
        components: LightComponents,
      }}
    >
      <div className={styles.login}>
        <div className={styles['login-box']}>
          <div className={styles['login-box-left']}>
            <div className={styles.logo}>
              <div className={styles.img} />
              <span>{t('$智慧空间操作系统$')}</span>
            </div>

            <div className={styles.main}>
              <div className={styles.title}>{t('$欢迎您登录$')}</div>
              <div className={styles.subtitle}>{t('$请输入用户名和密码$')}</div>
              <Form
                data={FormData}
                form={form}
                onFinish={onFinish}
                width={310}
                layout={{
                  labelCol: {
                    span: 0,
                  },
                  wrapperCol: {
                    span: 24,
                  },
                }}
              >
                <Form.Item name="imageCode">
                  <Input
                    className="imageCode"
                    prefix={<img src={img} alt="" onClick={loginCode} />}
                    autoComplete="off"
                  />
                </Form.Item>
                <div className={styles.remember}>
                  <Checkbox
                    onChange={({ target }) => setIsRemember(target.checked)}
                    checked={isRemember}
                  >
                    {t('$记住密码$')}
                  </Checkbox>
                  {/* <a className={styles.forget}>忘记密码？</a> */}
                </div>
                <Form.Item>
                  <Button type="primary" htmlType="submit" loading={loading}>
                    {t('$登录$')}
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </div>
          <div className={styles['login-box-right']} />
        </div>
        <a
          className={styles.beian}
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noreferrer"
        >
          {t('$备案号：粤ICP备20012437号-1$')}
        </a>
      </div>
    </ConfigProvider>
  )
}
export default Login
