import React, { Component, useEffect }from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NotFound from './component/Main/NotFound/NotFound';
import Login from './component/Main/User/Login';
import SignUp from './component/Main/User/SignUp';
import Main from './component/Main';
import { useState } from "react";
import Logout from './component/Main/User/logout';
import axios from 'axios';



const App = () => {
	const [loggind, setloggind] = useState(false)
	const [username, setUsername] = useState('')
	const [userId, setUserID] = useState()
	useEffect(() => {
 		const checkSession = async () => {
			try {
			  const response = await axios.get("http://localhost:9920/", { withCredentials: true });
			  if (response.data.loggedIn) {
				setloggind(true);
				setUsername(response.data.username.username);
				setUserID(response.data.username.id)
				}
			} catch (err) {
			  console.error("세션 확인 실패:", err);
			}
		  };
		  
	
		checkSession();
	  }, []);
	  
	return (
		<div className='App'>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Main loggind={loggind} username={username} userId={userId}/>}></Route>
					<Route path="/user/login" element={<Login loggind={loggind} setloggind={setloggind} setUsername={setUsername}/>}></Route>
          			<Route path="/user/signup" element={<SignUp />}></Route>
					<Route path='/user/logout' element={<Logout loggind={loggind} setloggind={setloggind} />}></Route>
					
					<Route path="*" element={<NotFound />}></Route>
				</Routes>
			</BrowserRouter>
		</div>
	);
};

export default App;