import React from 'react';

import {NavLink} from "react-router-dom";

import appSCSS from "../../app/app.module.scss"
import navSCSS from "./navSCSS.module.scss"

import imgProfile from "../../assets/images/profile/1.png"
import imgMain from "../../assets/images/nav/main.svg"
import imgSchedule from "../../assets/images/nav/schedule.svg"
import imgJournal from "../../assets/images/nav/journal.svg"
import imgBactLamp from "../../assets/images/nav/bact lamp.svg"
import imgStudents from "../../assets/images/nav/students.svg"
import imgTeachers from "../../assets/images/nav/teachers.svg"
import imgLogout from "../../assets/images/nav/logout.svg"

const Nav = ({setActiveLink, isOpen, handleClickClose, refNav}) => {
    return <div
        ref={refNav}
        className={appSCSS.nav + " " + appSCSS.bcg + " " + navSCSS.wrap + " " + (isOpen && navSCSS.active_nav)}>
        <nav className={navSCSS.grid}>
            <div className={navSCSS.link_profile}>
                <img src={imgProfile} alt={"image of profile"}/>
                <div className={navSCSS.wrap_info}>
                    <p className={navSCSS.full_name}>Fullname</p>
                    <p className={navSCSS.email}>template@gmail.com</p>
                </div>
            </div>
            <ul onClick={handleClickClose} className={navSCSS.buttons}>
                <li>
                    <NavLink to={"/"} className={setActiveLink}>
                        <img src={imgMain} alt={"main"}/>
                        <p>Главная</p>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/schedule"} className={setActiveLink}>
                        <img src={imgSchedule} alt={"schedule"}/>
                        <p>Расписание</p>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/journal"} className={setActiveLink}>
                        <img src={imgJournal} alt={"journal"}/>
                        <p>Журнал</p>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/bactericidal-lamp"} className={setActiveLink}>
                        <img src={imgBactLamp} alt={"bactericidal lamp"}/>
                        <p>Кварцевание</p>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/students"} className={setActiveLink}>
                        <img src={imgStudents} alt={"students"}/>
                        <p>Студенты</p>
                    </NavLink>
                </li>
                <li>
                    <NavLink to={"/teachers"} className={setActiveLink}>
                        <img src={imgTeachers} alt={"teachers"}/>
                        <p>Преподаватели</p>
                    </NavLink>
                </li>
                <li>
                    <img src={imgLogout} alt={"logout"}/>
                    <p>Выйти</p>
                </li>
            </ul>
        </nav>
    </div>
}

export default Nav;
