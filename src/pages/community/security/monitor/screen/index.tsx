/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:47:51
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 16:11:32
 * @Description: 安防监控-分屏监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import LeftList from './left'
import { SplitScreen, SplitSelector } from './split'
import VideoPlayer from './live'
import { useApi } from '@/hooks'
import { Form, Icon } from '@/components'
import { withFullScreen } from '@/hoc'
import VideoBack from './back'
// import Cache from '@/utils/cache'
import Detail from './detail'
import Snapshot from './snapshot'
import { message } from 'antd'
import { dataUrlToFile } from '@/utils/file'
import DeviceTable from './table'
import { useVideoFull } from '../../device/player'
import cx from 'classnames'
import styles from './index.module.less'
import type { DeviceType } from '@/api/community/security/monitor'
import { useSplitScreen } from '@store/splitScreen'

const FullScreen = withFullScreen(<Icon name="fullPage" size={18} color="#222121" />)

const splitConfig = [1, 4, 9, 12]

const SecurityMonitorScreen: React.FC = () => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()
  const { useMonitorScreenApi } = useApi('SecurityMonitor')
  const { dispatchAddDeviceFocus, dispatchCancelDeviceFocus } = useMonitorScreenApi()

  const { isFull, onCheckFull, onClickFull } = useVideoFull()

  const contentRef = useRef<HTMLDivElement>(null)
  const [form] = Form.useForm()

  const [active, setActive] = useState(0)
  const [devId, setDevId] = useState(0)
  // const [devIds, setDevIds] = useState<number[]>([])
  const [deviceId, setDeviceId] = useState('')
  const [spaceName, setSpaceName] = useState('')
  const [deviceActive, setDeviceActive] = useState('')
  const [deviceName, setDeviceName] = useState('')
  const [source, setSource] = useState<Record<number, string>>({})
  const [productCodeArr, setProductCodeArr] = useState<Record<number, string>>({})
  const [tokenArr, setTokenArr] = useState<Record<number, string>>({})
  const [deviceInfo, setDeviceInfo] = useState<Record<number, DeviceType>>({})
  const [projectId, setProjectId] = useState(0)
  const [projectName, setProjectName] = useState('')
  // const [splitCount, setSplitCount] = useState(4)
  const [showBack, setShowBack] = useState(false)
  const [refreshFocusList, setRefreshFocusList] = useState(false)
  const [deviceList, setDeviceList] = useState<DeviceType[]>([])
  const [showDetail, setShowDetail] = useState(false)
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [shotImg, setShotImg] = useState('')
  const [eventImage, setEventImage] = useState<File>()
  const [eventTime, setEventTime] = useState('')
  const [showTable, setShowTable] = useState(false)
  // const init = useRef(true)

  const { splitCount, setSplitCount, getSplitSize } = useSplitScreen()

  useEffect(() => {
    getSplitSize()
  }, [getSplitSize])

  const onSplit = (v: number) => {
    setSplitCount(v)
    setTimeout(() => {
      getSplitSize()
    }, 0)
  }

  const handleSelectDevice = useCallback(
    async (key, item: DeviceType) => {
      console.log(key, item)
      if (!item) return
      if (key) {
        setDeviceActive(key)
      }
      if (key?.includes?.('parent')) {
        return
      }
      // if (devIds.includes(item.devId)) {
      //   message.info('该设备已在播放列表中')
      //   return
      // }

      const res = await fetchAliyunVideoLive({ devId: item.devId })
      if (!res) {
        return
      }
      // setDevIds((ids) => [...ids, item.devId])
      // console.log(item)
      setDeviceInfo((o) => ({
        ...o,
        [active]: item,
      }))
      setProductCodeArr((v: any) => ({
        ...v,
        [active]: res.productCode,
      }))
      setSource((s: any) => ({
        ...s,
        [active]: res.wsVideoUrl || res.videoUrl,
      }))
      setTokenArr((t: any) => ({
        ...t,
        [active]: res.accessToken,
      }))
    },
    [active, fetchAliyunVideoLive],
  )
  // 关注
  const onCollect = useCallback(
    (item: DeviceType) => {
      // console.log(item)
      let dispatch = dispatchAddDeviceFocus
      if (item.focusStatus) {
        dispatch = dispatchCancelDeviceFocus
      }
      dispatch({ devId: item.devId, projectId }, () => {
        setDeviceInfo((info) => {
          const keys = Object.keys(info)?.filter((k) => info[k]?.devId === item.devId)
          keys.forEach((k) => {
            info[k] = {
              ...item,
              focusStatus: +!item.focusStatus,
            }
          })
          return { ...info }
        })
        setRefreshFocusList((r) => !r)
      })
    },
    [dispatchAddDeviceFocus, dispatchCancelDeviceFocus, projectId],
  )
  // 已选择设备
  const selectedDevice = useMemo(() => {
    return Object.keys(source).map((key) => deviceInfo[key]?.devId)
  }, [deviceInfo, source])
  // 回放
  const onPlayback = useCallback((info) => {
    setDevId(info?.devId)
    setDeviceName(info?.deviceName)
    setShowBack(true)
  }, [])
  // 取消视频播放
  const onCancle = useCallback((index) => {
    setSource((s) => {
      s[index] = ''
      return { ...s }
    })
    setDeviceInfo((info) => {
      // @ts-ignore
      info[index] = null
      return { ...info }
    })
  }, [])
  // 详情
  const onDetail = useCallback((info) => {
    setShowDetail(true)
    setDevId(info?.devId)
  }, [])
  // 抓图
  const onSnapshot = useCallback((url: string, time: string, info) => {
    if (!url || url === 'data:,') {
      message.info('设备画面未成功加载，无法抓图')
      return
    }
    setDevId(info?.devId)
    setDeviceId(info?.deviceId)
    setDeviceName(info?.deviceName)
    setSpaceName(info?.spaceName)
    setShotImg(url)
    setShowSnapshot(true)
    setEventImage(dataUrlToFile(url, `${new Date().getTime()}.png`))
    setEventTime(time)
  }, [])
  const snapDevData = useMemo(() => {
    return {
      deviceId,
      deviceName,
      spaceName,
    }
  }, [deviceId, deviceName, spaceName])
  // 选择视频
  const onChangeSource = useCallback(() => {
    setShowTable(true)
  }, [])
  // 监听项目切换，恢复默认画面
  const onProject = useCallback((id, name, isInit) => {
    setProjectId(id)
    setProjectName(name)
    if (isInit) {
      return
    }
    console.log(id, name)
    setSource({})
    setDeviceInfo([])
  }, [])

  const onCancelCollect = (id: number) => {
    setDeviceInfo((info) => {
      const keys = Object.keys(info)?.filter((k) => info[k]?.devId === id)
      keys.forEach((k) => {
        info[k] = {
          ...(info[k] ?? {}),
          focusStatus: 0,
        }
      })
      return { ...info }
    })
  }

  return (
    <>
      <LayoutWithLeftTree
        width={253}
        tree={
          <LeftList
            active={deviceActive}
            onClick={handleSelectDevice}
            projectId={projectId}
            onProject={onProject}
            selectedKeys={selectedDevice}
            refresh={refreshFocusList}
            getList={setDeviceList}
            onCancelCollect={onCancelCollect}
          />
        }
        treeStyle={{ paddingTop: 13 }}
        noGap={true}
        contentClass={cx(styles.content, { [styles['full-screen']]: isFull })}
        style={{ display: showBack ? 'none' : 'block' }}
      >
        <div
          id="split-screen-content"
          ref={contentRef}
          style={{ height: '100%', position: 'relative' }}
        >
          <h3 className={styles.header}>
            {/* <span>{splitCount}屏</span> */}
            <div className={styles.icons}>
              <SplitSelector
                onSplit={onSplit}
                // @ts-ignore
                getPopupContainer={() => contentRef.current}
                splitConfig={splitConfig}
              />
              <FullScreen onCheck={onCheckFull} onClick={onClickFull} />
            </div>
          </h3>
          <SplitScreen active={active} onCellClick={setActive}>
            {new Array(splitCount).fill(0).map((_item, index) => {
              // const rowHeight = row.current?.getBoundingClientRect().height ?? 2
              return (
                <VideoPlayer
                  // eslint-disable-next-line react/no-array-index-key
                  key={index}
                  id={`video-player-id-${index}`}
                  src={source[index]}
                  control
                  focus={!!deviceInfo[index]?.focusStatus}
                  devId={deviceInfo[index]?.devId}
                  deviceName={deviceInfo[index]?.deviceName}
                  isPtzControl={deviceInfo[index]?.isPtzControl}
                  onCollect={() => onCollect(deviceInfo[index])}
                  onPlayback={() => onPlayback(deviceInfo[index])}
                  onCancle={() => onCancle(index)}
                  onDetail={() => onDetail(deviceInfo[index])}
                  onSnapshot={(url: string, time: string) =>
                    onSnapshot(url, time, deviceInfo[index])
                  }
                  onChangeSource={onChangeSource}
                  onTokenRefresh={() => {
                    handleSelectDevice(deviceActive, deviceInfo[index])
                  }}
                  productCode={productCodeArr[index]}
                  accessToken={tokenArr[index]}
                  active={active === index}
                />
              )
            })}
          </SplitScreen>
          {/* <Loading show={loading} backgroundColor="rgba(0, 0, 0, 0.25)" /> */}
        </div>
      </LayoutWithLeftTree>
      {showBack && (
        <VideoBack devId={devId} deviceName={deviceName} onBack={() => setShowBack(false)} />
      )}
      <Detail
        visible={showDetail}
        devId={devId}
        deviceName={deviceName}
        onCancel={() => setShowDetail(false)}
      />
      <Snapshot
        form={form}
        visible={showSnapshot}
        url={shotImg}
        devId={devId}
        deviceData={snapDevData}
        projectName={projectName}
        eventTime={eventTime}
        eventImage={eventImage}
        onSuccess={() => setShowSnapshot(false)}
        onCancel={() => setShowSnapshot(false)}
      />
      <DeviceTable
        visible={showTable}
        onCancel={() => setShowTable(false)}
        deviceList={deviceList || []}
        projectName={projectName}
        onRowClick={(row) => {
          handleSelectDevice?.(`all-${row.devId}`, row)
          setShowTable(false)
        }}
      />
    </>
  )
}
export default SecurityMonitorScreen
