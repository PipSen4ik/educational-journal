import React from 'react';

import mainSCSS from "./mainSCSS.module.scss"
import appSCSS from "../../app/app.module.scss"

import CurrentWeek from "../../components/current week/list/current-week-container";
import Lessons from "../../components/lessons/list/lessons-container";
import LessonsItem from "../../components/lessons/item/lessons-item";

function Main() {
    return <>
        <main className={[appSCSS.content, mainSCSS.wrap_main].join(" ")}>
            <div className={mainSCSS.wrap_first}>
                <CurrentWeek/>
            </div>
            <div className={mainSCSS.wrap_second}>
                <Lessons>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                    <LessonsItem startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={""}/>
                </Lessons>
            </div>
        </main>
        <aside className={[appSCSS.right_aside, mainSCSS.wrap_right_aside].join(" ")}>
            <div className={mainSCSS.events_wrap}>
                <div className={mainSCSS.title}>
                    <p>Предстоящие события</p>
                </div>
                <div className={mainSCSS.events}>
                    <div className={mainSCSS.event}>
                        <div className={mainSCSS.day}>
                            <p>Сегодня</p>
                        </div>
                        <div className={mainSCSS.name_date}>
                            <p className={mainSCSS.name_of_event}>Промежуточная аттестация</p>
                            <p className={mainSCSS.date_to_event}>24.12.22 - 30.12.22</p>
                        </div>
                    </div>
                    <div className={mainSCSS.event}>
                        <div className={mainSCSS.day}>
                            <p>12 дней</p>
                        </div>
                        <div className={mainSCSS.name_date}>
                            <p className={mainSCSS.name_of_event}>Каникулы</p>
                            <p className={mainSCSS.date_to_event}>24.12.22 - 30.12.22</p>
                        </div>
                    </div>
                    <div className={mainSCSS.event}>
                        <div className={mainSCSS.day}>
                            <p>36 дней</p>
                        </div>
                        <div className={mainSCSS.name_date}>
                            <p className={mainSCSS.name_of_event}>Учебная практика</p>
                            <p className={mainSCSS.date_to_event}>24.12.22 - 30.12.22</p>
                        </div>
                    </div>
                    <div className={mainSCSS.event}>
                        <div className={mainSCSS.day}>
                            <p>52 дня</p>
                        </div>
                        <div className={mainSCSS.name_date}>
                            <p className={mainSCSS.name_of_event}>Производственная практика</p>
                            <p className={mainSCSS.date_to_event}>24.12.22 - 30.12.22</p>
                        </div>
                    </div>
                    <div className={mainSCSS.event}>
                        <div className={mainSCSS.day}>
                            <p>84 дня</p>
                        </div>
                        <div className={mainSCSS.name_date}>
                            <p className={mainSCSS.name_of_event}>Государственная итоговая аттестация</p>
                            <p className={mainSCSS.date_to_event}>24.12.22 - 30.12.22</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    </>
}

export default Main;