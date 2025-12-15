import { useState } from "react";
import axios from "axios";
import style from "./input.module.css";
import { useNavigate } from "react-router-dom";

function Login({loggind, setloggind, setUsername}) {
  const navigate = useNavigate();
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      if (!loggind) {
        const response = await axios.post(
          "http://localhost:9920/api/user/login",
          { username, password },
          { withCredentials: true }
        );
  
        console.log(response.data); 
        setloggind(response.data.loggedIn);           
        setUsername(response.data.username);
        window.location.replace("/")
        return;                     
      }
  
      alert("이미 로그인이 되어 있습니다");
      window.location.replace("/")
    } catch (err) {
      console.error(err);
      alert("로그인 실패");
    }
  };
  

  return (
    <div className={style.inputform}>
      <h2 className={style.title}>CRAEM 로그인하기</h2>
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
      <button onClick={handleLogin} className={style.submitBtn}>로그인</button>
    </div>
  );
}

export default Login;
