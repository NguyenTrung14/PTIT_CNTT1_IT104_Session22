import { Select } from "antd"

export default function Ex4() {
    return (
        <Select defaultValue={"Nguyễn Văn Nam"} 
            style={{ width: 160 }}
            options={[
                {value: "setting", label: "Cài đặt"},
                {value: "changePass", label: "Đổi mật khẩu"},
                {value: "logout", label: "Đăng xuất"},
            ]}>
        </Select>
    )
}