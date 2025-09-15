/*
 * @Author: linqibin
 * @Date: 2021-12-14 09:24:36
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-23 16:49:51
 * @Description: 顶部右侧功能栏
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Avatar, Dropdown, Row, Col, Menu, Button } from 'antd'
import { FuncButton, Icon, Modal } from '@/components'
import { Link } from 'react-router-dom'
import { UserOutlined } from '@ant-design/icons'
import styles from './tool.module.less'
import { useUserStore } from '@store/user'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useStyleStore } from '@store/style'
import cx from 'classnames'
import { requireImage } from '@/utils/tool'
import Config from './config'
import EventEmitter from 'events'

const emitter = new EventEmitter()

const HeaderTool: React.FC<{
  sysMenu: any
  moduleId: string
  featchCaseList: () => void
}> = ({ sysMenu, featchCaseList }) => {
  const { headPhoto, userInfo, getUserInfo } = useUserStore()
  const [theme, setTheme] = useStyleStore((state) => [state.theme, state.setTheme])

  const [showSkin, setShowSkin] = useState(false)

  const preTheme = useRef<string>()

  const changeSkin = useCallback(() => {
    setShowSkin(true)
    preTheme.current = theme
  }, [theme])

  useEffect(() => {
    getUserInfo()
  }, [getUserInfo])

  const [isCs, setIsCs] = useState(true)
  const [visible, setVisible] = useState(false)
  const onClose = useCallback(() => {
    setVisible(false)
  }, [])

  return (
    <div className={styles['header-tool']}>
      <FuncButton
        code={['csCase', 'bsCase']}
        render={{
          csCase: (
            <Button
              onClick={() => {
                setIsCs(true)
                setVisible(true)
              }}
            >
              <Icon name="csCase" size={14} color="#2F88FD" />
              3D推流案例配置
            </Button>
          ),
          bsCase: (
            <Button
              onClick={() => {
                setIsCs(false)
                setVisible(true)
              }}
            >
              <Icon name="bsCase" size={14} color="#2F88FD" />
              3DBS案例配置
            </Button>
          ),
        }}
      />

      {!headPhoto ? (
        <Avatar size={36} icon={<UserOutlined />} />
      ) : (
        // 测试的电脑src为空字符串时会显示图片加载失败，不会显示默认图标？？？
        <Avatar size={36} icon={<UserOutlined />} src={headPhoto} />
      )}
      <Dropdown
        overlayClassName="user-overlay"
        overlayStyle={{ zIndex: 100001 }}
        dropdownRender={() => (
          <Menu>
            <Menu.Item key="guide" className={styles.guide}>
              <div
                onClick={() => {
                  emitter.emit('goOut3d')
                  window.location.href = '/welcome'
                }}
                className={styles.button}
              >
                <Icon name="fanhuiyindaoye" className={styles.icon} />
                返回引导页
              </div>
            </Menu.Item>
            <Menu.Item key="skin" icon={<Icon name="skin" size={14} />}>
              <a onClick={changeSkin}>切换风格</a>
            </Menu.Item>
            <Menu.Item key="logout" icon={<Icon name="logout" size={16} />}>
              <div
                onClick={() => {
                  emitter.emit('goOut3d')
                  window.location.href = '/login'
                }}
              >
                退出登录
              </div>
            </Menu.Item>
          </Menu>
        )}
      >
        <div className={styles.username}>
          <span className={styles.text} title={userInfo?.realName}>
            {userInfo?.realName}
          </span>
          <Icon name="dropdown" className={styles.arrow} />
        </div>
      </Dropdown>
      <Modal
        title="切换风格"
        width={460}
        open={showSkin}
        onCancel={() => {
          setShowSkin(false)
          setTheme(preTheme.current as string)
        }}
        onOk={() => setShowSkin(false)}
      >
        <Row justify="center" gutter={50}>
          <Col
            className={cx(styles.skin, { [styles.active]: theme === 'light' })}
            onClick={() => setTheme('light')}
          >
            <img src={requireImage('@/assets/img/svg/light.svg')} />
            <span className={styles.skin_checked}>
              <Icon name="ok" size={12} />
            </span>
            <span className={styles.skin_name}>浅色</span>
          </Col>
          <Col
            className={cx(styles.skin, { [styles.active]: theme === 'dark' })}
            onClick={() => setTheme('dark')}
          >
            <img src={requireImage('@/assets/img/svg/dark.svg')} />
            <span className={styles.skin_checked}>
              <Icon name="ok" size={12} />
            </span>
            <span className={styles.skin_name}>深色</span>
          </Col>
        </Row>
      </Modal>

      <Config visible={visible} onClose={onClose} isCs={isCs} featchCaseList={featchCaseList} />
    </div>
  )
}

export default HeaderTool
