/*
 * @Author: linqibin
 * @Date: 2024-03-28 14:58:46
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-26 17:39:53
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form, Icon } from '@/components'
import { Button, Checkbox, Col, ConfigProvider, Input, message, Row, theme } from 'antd'
import md5 from 'md5'
import { useApi } from '@/hooks'
import Cache from '@/utils/cache'
import { AES } from '@/utils/crypto'
// import { useModel } from 'umi'
import styles from './new.module.less'
import type { FormDataType } from '@/components/form/type'
import { Light, LightComponents } from '@/theme'
import Logo from '@/assets/img/login/new/logo.png'
import { useTranslation } from 'react-i18next'
import { useCodeverStore } from '@store/codever'
import License from './license'
import { useQuery } from '@tanstack/react-query'
import { useSystemStore } from '@store/system'
const Login: React.FC = () => {
  const [form] = Form.useForm()
  const { useLogin } = useApi('Login')
  const { login, loginCode, img, uuId, loading } = useLogin()
  const [isRemember, setIsRemember] = useState(() => {
    return !!Cache.get('pass')
  })
  const { t } = useTranslation('login')

  const [systemInfo, getSystemInfo] = useSystemStore((state) => [
    state.systemInfo,
    state.getSystemInfo,
  ])
  useQuery(['systemInfo'], async () => {
    return await getSystemInfo()
  })

  //lincense校验
  const [needLicense, setNeedLicense] = useState(false)
  const [remainDays, setRemainDays] = useState(0)

  const { useLincenseApi } = useApi('Login')
  const { validLincense } = useLincenseApi()

  const onValidLincense = useCallback(() => {
    validLincense((data: any) => {
      setNeedLicense(!data?.valid)
      setRemainDays(data?.remainDays)
    })
  }, [validLincense])

  useEffect(() => {
    if (systemInfo?.nodeType === 'EDGE') {
      onValidLincense()
    }
  }, [onValidLincense, systemInfo?.nodeType])

  const onLicenseFinish = useCallback(() => {
    onValidLincense()
  }, [onValidLincense])

  const codever = useCodeverStore((state) => state.codever)
  const FormData = useMemo<FormDataType[]>(() => {
    return [
      {
        key: '1',
        field: 'INPUT',
        name: 'username',
        label: t('$用户名$'),
        props: {
          prefix: <Icon name="phone" size={22} color="#CBCBCB" />,
        },
        style: {
          height: 50,
          borderRadius: 8,
        },
      },
      {
        key: '2',
        field: 'INPUT.PASSWORD',
        name: 'password',
        label: t('$密码$'),
        props: {
          prefix: <Icon name="password1" size={22} color="#CBCBCB" />,
        },
        style: {
          height: 50,
          borderRadius: 8,
        },
      },
    ]
  }, [t])
  const onFinish = useCallback(
    (values: { username: string; password: string; imageCode: string }) => {
      const { username, password, imageCode } = values
      if (isRemember) {
        Cache.set('pass', {
          username: username.trim(),
          password: AES.encrypt(password.trim()),
        })
      }
      login(
        {
          username: username.trim(),
          access: md5(password.trim()).toUpperCase(),
          uuId,
          imageCode,
        },
        () => {
          if (!needLicense && remainDays <= 30 && systemInfo?.nodeType === 'EDGE') {
            setTimeout(() => {
              message.info('您得lincense有效期还剩' + remainDays + '天，请及时续期。')
            }, 1000)
          }
        },
      )
      // appLoginApi({
      //   username,
      //   access: md5(password).toUpperCase(),
      //   grant_type: 'app_password'
      // })
    },
    [isRemember, login, needLicense, remainDays, systemInfo?.nodeType, uuId],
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
        <div className={styles.logo}>{codever !== 'ZX' && <img src={Logo} alt="" />}</div>
        <div className={styles['login-box']}>
          <div className={styles['login-box-left']} />
          <div className={styles['login-box-right']}>
            {!needLicense && (
              <div className={styles.main}>
                {/* <div className={styles.title}>欢迎登录</div> */}
                <div className={styles.system}>
                  {codever !== 'ZX' ? t('$欢迎登录天枢平台$') : t('$欢迎登录智慧空间操作系统$')}
                </div>
                <div className={styles.subtitle}>{t('$请输入用户名和密码$')}</div>
                <Form
                  data={FormData}
                  form={form}
                  onFinish={onFinish}
                  width={366}
                  layout={{
                    labelCol: {
                      span: 0,
                    },
                    wrapperCol: {
                      span: 24,
                    },
                  }}
                >
                  <Row>
                    <Form.Item name="imageCode" noStyle>
                      <Input
                        className="imageCode"
                        style={{
                          height: 50,
                          width: 166,
                          textAlign: 'center',
                        }}
                        autoComplete="off"
                      />
                    </Form.Item>
                    <Col
                      style={{
                        alignItems: 'center',
                        display: 'flex',
                        marginLeft: 28,
                      }}
                    >
                      <img src={img} alt="" onClick={loginCode} />
                    </Col>
                  </Row>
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
            )}

            {needLicense && <License visible={needLicense} onFinish={onLicenseFinish} />}
          </div>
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
