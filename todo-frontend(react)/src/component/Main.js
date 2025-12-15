import Container from "./Main/container/container";
import Header from "./Main/header/header";
import { useState } from "react";


function Main(porps){

    return(
        <div>
            <Header username={porps.username} loggind={porps.loggind}/>
            <Container userId={porps.userId}/>
        </div>
    );
}
export default Main;