import { LoadingOutlined } from '@ant-design/icons'
import { Flex, Spin } from 'antd'

export default function Ex6 () { 
    return (
        <Flex align="center" gap="middle">
            <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
            <Spin indicator={<LoadingOutlined style={{ fontSize: 48, color: '#737c83' }} spin/>} />
            <Spin indicator={<LoadingOutlined style={{ fontSize: 48, color: '#198754' }} spin/>} />
        </Flex>
    )
}