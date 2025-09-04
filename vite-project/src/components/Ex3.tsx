import { Card, Button } from 'antd'

export default function Ex3() {
    return (
        <div className='d-flex gap-4'>
            <Card hoverable 
                style={{ width: 260 }}
                cover={<img alt="example" src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mba13-skyblue-select-202503?wid=892&hei=820&fmt=jpeg&qlt=90&.v=M2RyY09CWXlTQUp1KzEveHR6VXNxcTQ1bzN1SitYTU83Mm9wbk1xa1lWN2h4SGtCQ2R3aStVaDRhL2VUV1NjdkJkRlpCNVhYU3AwTldRQldlSnpRa0lIV0Fmdk9rUlVsZ3hnNXZ3K3lEVlk" />}
            >
                <Card.Meta title="Macbook Air 2022"/>
                <p>The reason I am selling the machine is because I upgraded to a new model.</p>
                <div className='d-flex gap-2 mt-4 align-items-center'>
                    <Button type="primary">Mua ngay</Button>
                    <Card.Meta description="Giá: 30.000.000đ" />
                </div>
            </Card>
            <Card hoverable 
                style={{ width: 260 }}
                cover={<img alt="example" src="https://bizweb.dktcdn.net/thumb/1024x1024/100/444/581/products/10ea3f92a09c24d40a838e7f8c0a9b-fed22e22-5a02-4774-9e91-e5e4dbe38ad8.png?v=1743752703673" />}
            >
                <Card.Meta title="Macbook Air 2019"/>
                <p>The reason I am selling the machine is because I upgraded to a new model.</p>
                <div className='d-flex gap-2 mt-4 align-items-center'>
                    <Button type="primary">Mua ngay</Button>
                    <Card.Meta description="Giá: 30.000.000đ" />
                </div>
            </Card>
        </div>
    )
}