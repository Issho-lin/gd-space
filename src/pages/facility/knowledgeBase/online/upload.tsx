import { UploadOutlined } from '@ant-design/icons'
import { Button, Upload } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './upload.module.less'

interface IProps {
  value?: File
  onChange?: (value?: File) => void
}

const UploadFile: React.FC<IProps> = ({ onChange, value }) => {
  const [fileList, setFileList] = useState<any[]>([])

  const isChange = useRef(false)

  const customRequest = useCallback(
    ({ file }) => {
      isChange.current = true
      onChange?.(file)
      setFileList([
        {
          name: file.name,
          status: 'done',
        },
      ])
      setTimeout(() => {
        isChange.current = false
      }, 500)
    },
    [onChange],
  )

  const onRemove = () => {
    setFileList([])
    onChange?.(undefined)
  }

  useEffect(() => {
    if (isChange.current) {
      return
    }
    if (!value) {
      setFileList([])
      return
    }
    setFileList([
      {
        name: value.name,
        status: 'done',
      },
    ])
  }, [value])

  return (
    <Upload
      className="file-uploader"
      fileList={fileList}
      customRequest={customRequest}
      onRemove={onRemove}
      maxCount={1}
    >
      <Button type="dashed" className={styles['upload-button']} icon={<UploadOutlined />}>
        上传文件
      </Button>
    </Upload>
  )
}
export default UploadFile
