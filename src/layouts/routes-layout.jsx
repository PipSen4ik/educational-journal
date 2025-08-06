import React from 'react';

import {Outlet} from "react-router-dom"

import Header from "../components/header/header-container";
import Nav from "../components/nav/nav-container";

function RoutesLayout() {
    return <>
        <Header/>
        <Nav/>
        <Outlet/>
    </>
}

export default RoutesLayout;