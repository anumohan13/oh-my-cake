import React, { useContext } from "react";
import { myContext } from "./Context";

function User() {
  const {
    Ban,
    setBan,
    user,
  } = useContext(myContext);


  function BanUser(email) {
    alert("User has been banned");
    setBan(email);
  }

  function UnBanUser(email) {
    alert("User has been unbanned");
    setBan("");
  }

  return (
    <div>
      <h2>User Details</h2>
      <div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {user.map((u) => {
              const isBanned = Ban === u.email;
              return (
                <tr key={u.email}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.password}</td>
                  <td>
                    <button onClick={(email) => (isBanned ? UnBanUser() : BanUser(u.email))}>
                      {isBanned ? "Unban" : "Ban"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default User;
