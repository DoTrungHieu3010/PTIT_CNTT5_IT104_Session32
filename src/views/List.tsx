import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../app/store";
import { deleteUser } from "../features/userSlice";

export default function ListUser() {
  const users = useSelector((state: RootState) => state.users);
  const dispatch = useDispatch();

  return (
    <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", margin: "20px auto" }}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Tên</th>
          <th>Giới tính</th>
          <th>Ngày sinh</th>
          <th>Địa chỉ</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.userName}</td>
            <td>{user.gender}</td>
            <td>{user.dateBirth}</td>
            <td>{user.address}</td>
            <td>
              <button onClick={() => alert(`Sửa user id=${user.id}`)}>Sửa</button>
              <button onClick={() => dispatch(deleteUser(user.id))} style={{ marginLeft: "8px" }}>
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
