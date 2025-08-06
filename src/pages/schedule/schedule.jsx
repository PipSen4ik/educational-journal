import React from 'react';

import appSCSS from "../../app/app.module.scss"
import scheduleSCSS from "./scheduleSCSS.module.scss";

import CurrentWeek from "../../components/current week/list/current-week-container";
import Lessons from "../../components/lessons/list/lessons-container";
import LessonsItem from "../../components/lessons/item/lessons-item";

function Schedule() {
    return <>
        <main className={[appSCSS.content, scheduleSCSS.wrap_schedule].join(" ")}>
            <div className={scheduleSCSS.wrap_first}>
                <CurrentWeek more/>
            </div>
            <div
                className={scheduleSCSS.wrap_second}>
                <Lessons more>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                    <LessonsItem more startTime={"9:00"} endTime={"9:45"} discipline={"УП.01. Учебная практика"}
                                 group={"28-3"} teacher={"Fullname"} audience={"402"} typeOfLesson={"ПР"}/>
                </Lessons>
            </div>
        </main>
    </>
}

export default Schedule;