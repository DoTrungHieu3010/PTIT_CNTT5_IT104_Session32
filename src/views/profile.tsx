import { useSelector } from "react-redux";
import { UserState } from "../store/Reducers/Profile.ts";

export default function Profile() {
  const user = useSelector((state: UserState) => state);

  return (
    <div style={{ border: "1px solid gray", padding: "16px", borderRadius: "8px" }}>
      <h2>Thông tin người dùng</h2>
      <p><b>ID:</b> {user.id}</p>
      <p><b>Họ tên:</b> {user.userName}</p>
      <p><b>Giới tính:</b> {user.gender}</p>
      <p><b>Ngày sinh:</b> {user.dateBirth}</p>
      <p><b>Địa chỉ:</b> {user.address}</p>
    </div>
  );
}
