import { Alert } from "antd"

export default function Ex5() {
    return (
        <div className="w-[300px] flex">
            <Alert message="Thêm tài khoản thành công" type="success" closable/>
            <Alert message="Thêm mới tài khoản thất bại" type="error" closable/>
            <Alert message="Tên không được để trống" type="warning" closable/>
        </div>
    )
}