import { Link } from "react-router-dom";
import style from "./header.module.css";

function Header({loggind, username}) {
  console.log(loggind);
  return (
    <div className={style.header}>
      <div className={style.nav}>
        <h1 className={style.logo}>
          <img src="img/logo.jpg" alt="" width="100" />
        </h1>

        {!username ? (
          <p className={style.logined}>안녕하세요 GUEST님</p>
        ) : (
          <p className={style.logined}>안녕하세요 {username}님</p>
        )}
          {loggind ? (<div className={style.UserController}><Link to="/user/logout" className={style.logout}><p>로그아웃</p></Link></div>):(<div className={style.UserController}><Link to="/user/signup"><p className={style.signup}>회원가입</p></Link><Link to="/user/login"><p>로그인</p></Link></div>)}
      </div>
    </div>
  );
}

export default Header;
