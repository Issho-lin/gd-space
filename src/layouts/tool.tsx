/*
 * @Author: linqibin
 * @Date: 2021-12-14 09:24:36
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-23 10:23:07
 * @Description: 顶部右侧功能栏
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Avatar, Dropdown, Badge, Row, Col, Menu, Upload, message } from 'antd'
import { Icon, Modal } from '@/components'
import { withFullScreen } from '@/hoc'
import { Link } from 'react-router-dom'
import { UserOutlined } from '@ant-design/icons'
// import SunOutlined from '@ant-design/icons/SunOutlined'
import styles from './tool.module.less'
import { useUserStore } from '@store/user'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useMessageStore } from '@store/message'
import { useStyleStore } from '@store/style'
import cx from 'classnames'
import { requireImage } from '@/utils/tool'
import { useChcekFull } from '@/hoc/withFullScreen'
import { useSystemStore } from '@store/system'
import { fileToText } from '@/utils/file'
import { useApi } from '@hooks'

const FullScreen = withFullScreen(
  <Icon name="fullscreen" size={15} title="进入全屏" className={styles['tool-icon']} />,
)
const OutFullScreen = withFullScreen(
  <Icon name="outfullscreen" size={15} title="退出全屏" className={styles['tool-out-icon']} />,
)

const HeaderTool: React.FC<{
  sysMenu: any
  msgMenu: any
  moduleId: string
}> = ({ sysMenu, msgMenu, moduleId }) => {
  const { useLincenseApi } = useApi('Login')
  const { importLincense } = useLincenseApi()

  const unReadTotal = useMessageStore((state) => state.unReadTotal)
  const { headPhoto, userInfo } = useUserStore()
  const [theme, setTheme] = useStyleStore((state) => [state.theme, state.setTheme])
  const [systemInfo] = useSystemStore((state) => [state.systemInfo])

  const [showSkin, setShowSkin] = useState(false)

  const preTheme = useRef<string>()

  const changeSkin = useCallback(() => {
    setShowSkin(true)
    preTheme.current = theme
  }, [theme])

  const { checkFull } = useChcekFull()
  const [isFull, setIsFull] = useState(checkFull())

  const onResize = useCallback(() => {
    const v = checkFull()
    setIsFull(v)
    // console.log({ isFull })
  }, [checkFull])

  useEffect(() => {
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
    }
  }, [onResize])
  // const items = useMemo(() => {
  //   return [
  //     {
  //       key: 'user',
  //       icon: <Icon name="user" size={16} />,
  //       label: <Link to="/setting/user">个人资料</Link>,
  //     },
  //     ...(!!sysMenu
  //       ? [
  //           {
  //             key: 'setting',
  //             icon: <Icon name="setting1" size={16} />,
  //             label: <Link to="/setting">系统设置</Link>,
  //           },
  //         ]
  //       : []),
  //     {
  //       key: 'help',
  //       icon: <Icon name="skin" size={14} />,
  //       // icon: <SunOutlined />,
  //       label: <a onClick={changeSkin}>切换风格</a>,
  //     },
  //     {
  //       key: 'logout',
  //       icon: <Icon name="logout" size={16} />,
  //       label: <Link to="/login">退出登录</Link>,
  //     },
  //   ]
  // }, [changeSkin, sysMenu])

  // useEffect(() => {
  //   console.log('headPhoto----', headPhoto)
  // }, [headPhoto])

  const beforeUpload = useCallback((file: any) => {
    console.log(file)
    const isLt500M = file.size < 1 * 1024 * 1024
    if (!isLt500M) {
      message.warning('仅支持最大1M的文件上传')
      return false
    }

    //判断是否是json文件
    const name = file.name
    const isLic = name?.split('.')[name?.split('.')?.length - 1] === 'lic'
    if (!isLic) {
      message.warning('请上传lic文件')
    }
    return isLic
  }, [])
  const handleCustomRequest = useCallback(
    async ({ file }) => {
      const content = await fileToText(file)
      importLincense({
        data: content,
      })
    },
    [importLincense],
  )

  return (
    <div className={styles['header-tool']}>
      {!!msgMenu?.resUrl && (
        <Link to={msgMenu.resUrl} title="消息中心">
          <Badge dot={!!unReadTotal}>
            <Icon
              name="notifyMenutool"
              // color={'#DADADA'}
              className={(styles['tool-icon'], styles['tool-icon-notify'])}
            />
          </Badge>
        </Link>
      )}
      {!!sysMenu?.resUrl && (
        <Link to={sysMenu.resUrl} title="系统设置">
          <Icon
            name="setting"
            // color={moduleId === sysMenu.resId ? '#F8603C' : '#DADADA'}
            className={cx(styles['tool-icon'], { [styles.active]: moduleId === sysMenu.resId })}
          />
        </Link>
      )}
      {isFull ? <OutFullScreen /> : <FullScreen />}
      {!headPhoto ? (
        <Avatar size={36} icon={<UserOutlined />} />
      ) : (
        // 测试的电脑src为空字符串时会显示图片加载失败，不会显示默认图标？？？
        <Avatar size={36} icon={<UserOutlined />} src={headPhoto} />
      )}
      {/* <Icon type="help" className={styles['tool-icon']} /> */}
      <Dropdown
        overlayClassName="user-overlay"
        overlayStyle={{ zIndex: 100001 }}
        dropdownRender={() => (
          <Menu>
            <Menu.Item key="guide" className={styles.guide}>
              <Link to="/welcome" className={styles.button}>
                <Icon name="fanhuiyindaoye" className={styles.icon} />
                返回引导页
              </Link>
            </Menu.Item>
            <Menu.Item key="user" icon={<Icon name="user" size={16} />}>
              <Link to="/setting/user">个人资料</Link>
            </Menu.Item>
            {!!sysMenu?.resUrl && (
              <Menu.Item key="setting" icon={<Icon name="setting1" size={16} />}>
                <Link to="/setting">系统设置</Link>
              </Menu.Item>
            )}
            <Menu.Item key="skin" icon={<Icon name="skin" size={14} />}>
              <a onClick={changeSkin}>切换风格</a>
            </Menu.Item>
            {systemInfo?.nodeType === 'EDGE' && (
              <Menu.Item key="license" icon={<Icon name="refresh1" size={14} />}>
                <Upload
                  className="license-uploader"
                  beforeUpload={beforeUpload}
                  customRequest={handleCustomRequest}
                  listType="picture-card"
                  showUploadList={false}
                >
                  license更新
                </Upload>
              </Menu.Item>
            )}
            <Menu.Item key="logout" icon={<Icon name="logout" size={16} />}>
              <Link to="/login">退出登录</Link>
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
    </div>
  )
}

export default HeaderTool
