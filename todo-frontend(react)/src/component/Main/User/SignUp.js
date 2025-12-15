import { useState } from "react";
import axios from "axios";
import style from "./input.module.css";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSignUp = async () => {
    try {
      const response = await axios.post(
        "http://localhost:9920/api/user/signup",
        { username, password }
      );

      alert("회원가입 성공!");
      console.log(response.data);
      setTimeout(() => navigate("/"), 0);
      

    } catch (err) {
      alert("회원가입 실패: " + (err.response?.data?.message || "알 수 없는 오류"));
      console.error(err);
    }
  };

  return (
    <div className={style.bg}>
      <div className={style.inputform}>
        <h2 className={style.title}>CRAEM 시작하기</h2>

        <input
          type="text"
          placeholder="아이디"
          value={username}
          onChange={(e) => setUserName(e.target.value)}
          className={style.username}
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={style.password}
        />

        <button onClick={handleSignUp} className={style.submitBtn}>
          회원가입
        </button>
      </div>
    </div>
  );
}

export default SignUp;
