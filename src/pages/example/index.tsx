/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-06 15:44:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Input, Select } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import { useAliplayer, useXgplayer, useH265, useApi, useHkplayer, useEasyplayer } from '@/hooks'
import { requireImage } from '@/utils/tool'

const Aliplayer: React.FC<{
  src: string
  type: number
}> = ({ src, type }) => {
  const id = 'test-aliplayer'

  useAliplayer({
    id,
    source: src,
    isLive: type === 1,
    autoplay: true,
    width: '1200px',
    height: '676px',
    // onLiveStreamStop: () => {
    //   console.log('更新资源')
    // },
  })
  return <div id={id} />
}

const Xgplayer: React.FC<{
  src: string
  type: number
  rmvb: number
}> = ({ src, type, rmvb }) => {
  const id = 'test-xgplayer'
  useXgplayer({
    id,
    url: src,
    autoplay: true,
    isLive: type === 1,
    type: rmvb === 1 ? 'hls' : 'flv',
    closeVideoClick: true,
    width: '1200px',
    height: '676px',
  })
  return <div id={id} />
}

// const HlsPlayer: React.FC<{
//   url: string
// }> = ({ url }) => {
//   const { ref, loading, Hls, hls } = useHls({ url })

//   useEffect(() => {
//     if (!hls) {
//       return
//     }
//     console.log(hls)
//     hls.on(Hls.Events.ERROR, (event, data) => {
//       console.log(event, data)
//     })
//   }, [Hls, hls])
//   return (
//     <div style={{ position: 'relative', backgroundColor: '#000000' }}>
//       {loading && (
//         <img
//           style={{
//             width: 50,
//             position: 'absolute',
//             left: '50%',
//             top: '50%',
//             transform: 'translate(-50%, -50%)',
//           }}
//           src={require('@/assets/img/gif/loading.gif')}
//           alt=""
//         />
//       )}
//       <video ref={ref} width={600} height={338} />
//     </div>
//   )
// }

// const VideoPlayer: React.FC<{
//   src: string
//   type: number
//   rmvb: number
// }> = ({ src, type, rmvb }) => {
//   const id = 'video-js-example'
//   const { snapshot } = useVideojs({
//     id,
//     src,
//     width: 600,
//     height: 338,
//     type: rmvb === 1 ? 'hls' : 'flv',
//     isLive: type === 1,
//   })
//   const [url, setUrl] = useState('')
//   return (
//     <>
//       <div
//         id={id}
//         onDoubleClick={() => {
//           const _url = snapshot()
//           if (_url) {
//             setUrl(_url)
//           }
//         }}
//       />
//       <img src={url} width={600} alt="" />
//     </>
//   )
// }

const H265Player: React.FC<{
  src: string
}> = ({ src }) => {
  const id = 'h265-player-example'

  const { loading } = useH265({
    id,
    src,
    width: 600 * 2,
    height: 338 * 2,
  })

  return (
    <div style={{ position: 'relative', backgroundColor: '#000000' }}>
      <div id={id} style={{ width: 600 * 2, height: 338 * 2 }} />
      {loading && (
        <img
          style={{
            width: 50,
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          src={requireImage('@/assets/img/gif/loading.gif')}
          alt=""
        />
      )}
    </div>
  )
}

const EasyPlayer: React.FC<{
  src: string
}> = ({ src }) => {
  const id = 'easy-player-example'
  useEasyplayer({ id, url: src, autoplay: true })

  return <div id={id} style={{ width: '1200px', height: '676px', margin: 'auto' }} />
}

const HKplayer: React.FC<{
  src: string
  type: number
}> = ({ src, type }) => {
  const id = 'test-hkplayer'
  useHkplayer({
    id,
    url: src,
    autoplay: true,
    isLive: type === 1,
  })
  return <div id={id} style={{ width: '1200px', height: '676px' }} />
}

const Example: React.FC = () => {
  const { useAliyunLocalApi, useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLocal } = useAliyunLocalApi()
  const { fetchAliyunVideoLive } = useAliyunLiveApi()

  const [devId, setDevId] = useState('')
  const [url, setUrl] = useState('')
  const [type, setType] = useState(1)
  const [order, setOrder] = useState(1)
  const [source, setSource] = useState(1)
  const [rmvb, setRmvb] = useState(1)

  useEffect(() => {
    ;(async () => {
      if (!devId) {
        return
      }
      if (type === 1) {
        const res = await fetchAliyunVideoLive({
          devId,
        })
        if (res) {
          setUrl(res.wsVideoUrl || res.videoUrl)
        }
        return
      }
      const res = await fetchAliyunVideoLocal({
        devId: +devId,
        beginTime: '2022-06-29 08:00:00',
        endTime: '2022-06-29 12:00:00',
      })
      if (res) {
        setUrl(res.vodUrl)
      }
    })()
  }, [devId, fetchAliyunVideoLive, fetchAliyunVideoLocal, type])

  const onSearch = useCallback(
    (v) => {
      if (source === 1) {
        setUrl(v)
      } else {
        setDevId(v)
      }
    },
    [source],
  )

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div>
        <Select onChange={setType} value={type} style={{ width: 120 }}>
          <Select.Option value={1}>直播</Select.Option>
          <Select.Option value={2}>录播</Select.Option>
        </Select>
        <Select onChange={setOrder} value={order} style={{ width: 120 }}>
          <Select.Option value={1}>aliplayer</Select.Option>
          <Select.Option value={2}>xgplayer</Select.Option>
          <Select.Option value={3}>hkplayer</Select.Option>
          {type === 1 && <Select.Option value={5}>h265web</Select.Option>}
          {type === 1 && <Select.Option value={6}>easyPlayer</Select.Option>}
        </Select>
        {order === 2 && (
          <Select onChange={setRmvb} value={rmvb} style={{ width: 120 }}>
            <Select.Option value={1}>hls</Select.Option>
            <Select.Option value={2}>flv</Select.Option>
          </Select>
        )}
        <Select onChange={setSource} value={source} style={{ width: 120 }}>
          <Select.Option value={1}>视频流地址</Select.Option>
          <Select.Option value={2}>设备Id</Select.Option>
        </Select>
        <Input.Search onSearch={onSearch} enterButton style={{ width: 300, marginBottom: 20 }} />
        <Button type="primary" onClick={() => setUrl('')}>
          初始化
        </Button>
      </div>
      {order === 1 && <Aliplayer src={url} type={type} />}
      {order === 2 && <Xgplayer src={url} type={type} rmvb={rmvb} />}
      {/* {order === 3 && <HlsPlayer url={url} />} */}
      {order === 3 && <HKplayer src={url} type={type} />}
      {order === 5 && <H265Player src={url} />}
      {order === 6 && <EasyPlayer src={url} />}
    </div>
  )
}

export default Example
