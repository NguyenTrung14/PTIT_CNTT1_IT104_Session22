import {Input} from 'antd'

export default function Ex2() {
    return (
        <div className='d-flex flex-column gap-2'>
            <Input size="large" placeholder="Input cỡ lớn" />
            <Input size="middle" placeholder="Input cỡ trung bình" />
            <Input size="small" placeholder="Input cỡ nhỏ" />
        </div>
    )
}