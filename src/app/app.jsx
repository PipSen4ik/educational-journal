import React from "react";
import {Route, Routes} from "react-router-dom";

import Schedule from "../pages/schedule/schedule";
import Main from "../pages/main/main";
import RoutesLayout from "../layouts/routes-layout";
import Journal from "../pages/journal/journal";

function App() {
    return <Routes>
        <Route path={"/"} element={<RoutesLayout/>}>
            <Route index element={<Main/>}/>
            <Route path={"/schedule"} element={<Schedule/>}/>
            <Route path={"/journal"} element={<Journal/>}/>
            <Route path={"*"}/>
        </Route>
    </Routes>
}

export default App;