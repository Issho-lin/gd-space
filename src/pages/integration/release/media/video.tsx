/*
 * @Author: linqibin
 * @Date: 2023-02-21 11:25:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:13:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, AliVideoPlayer } from '@/components'
// import { useAliplayer } from '@/hooks'
import './video.less'

interface IP {
  visible: boolean
  source: string
  onCancel?: () => void
  title?: string
}

// const FlvPlayer: React.FC<{ src: string }> = ({ src }) => {
//   const id = 'integration-flv-player'
//   useVideojs({
//     id,
//     src,
//     width: 760,
//     type: 'flv',
//     isLive: false,
//     controls: true
//   })
//   return <div id={id} />
// }

// const AliPlayer: React.FC<{ src: string }> = ({ src }) => {
//   const id = 'integration-ali-player'
//   useAliplayer({
//     id,
//     source: src,
//     width: '760px',
//     height: '500px',
//     autoplay: true,
//     isLive: false,
//     controlBarVisibility: 'hover',
//   })
//   return <div id={id} />
// }

// const WindowMediaPlayer: React.FC<{ src: string }> = ({ src }) => {
//   return (
//     <object
//       id="MediaPlayer"
//       classID="clsid:6BF52A52-394A-11D3-B153-00C04F79FAA6"
//       width="760"
//       height="500"
//       // @ts-ignore
//       standby="Loading Windows Media Player components…"
//       type="application/x-oleobject"
//       codebase="http://activex.microsoft.com/activex/controls/mplayer/en/nsmp2inf.cab#Version=6,4,7,1112"
//     >
//       <param name="FileName" value={src} />
//       <param name="AutoStart" value="true" />
//       <param name="ShowControls" value="true" />
//       <param name="BufferingTime" value="2" />
//       <param name="ShowStatusBar" value="true" />
//       <param name="AutoSize" value="true" />
//       <param name="InvokeURLs" value="false" />
//       <param name="AnimationatStart" value="1" />
//       <param name="TransparentatStart" value="1" />
//       <param name="Loop" value="1" />
//       <embed
//         type="application/x-mplayer2"
//         src={src}
//         // @ts-ignore
//         name="MediaPlayer"
//         autostart="1"
//         showstatusbar="1"
//         showdisplay="1"
//         showcontrols="1"
//         loop="0"
//         videoborder3d="0"
//         pluginspage="http://www.microsoft.com/Windows/MediaPlayer/"
//         width="760"
//         height="500"
//       />
//     </object>
//   )
// }

const VideoPlayer: React.FC<IP> = ({ visible, source, onCancel, title = '视频播放器' }) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      footer={null}
      wrapClassName="integration-video-player"
      title={title}
      width={760}
    >
      {visible && <AliVideoPlayer src={source} />}
    </Modal>
  )
}
export default VideoPlayer
