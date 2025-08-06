import React from 'react';

import {
    transfer_day_of_week_to_word_calendar,
    transfer_number_of_month_to_word_calendar
} from "../../help functions/transfers-calendar";

import dateControlSCSS from "./date-controlSCSS.module.scss"
import imgLeftArrow from "../../assets/images/left arrow.svg";
import imgRightArrow from "../../assets/images/right arrow.svg";

const DateControl = ({
                         more,
                         moreJournal,
                         showCountCurrent,
                         buttonDateControl,
                         selectedFullDate,
                         selectedFullDateSmall,
                         next,
                         prev
                     }) => {
    return <div className={dateControlSCSS.date_wrap + " " + (more && dateControlSCSS.spec)}>
        <img onClick={prev} className={dateControlSCSS.left_arrow + " " + (more && dateControlSCSS.active)}
             src={imgLeftArrow}
             alt={"left arrow"}/>
        <p className={dateControlSCSS.date}>{(((more || moreJournal) && (`${transfer_number_of_month_to_word_calendar(selectedFullDate.getMonth())} ${selectedFullDate.getFullYear()} ${moreJournal ? "" : more ? "г." : ""}`)) || (`${selectedFullDateSmall.getDate()} ${transfer_number_of_month_to_word_calendar(selectedFullDateSmall.getMonth(), true)}, ${transfer_day_of_week_to_word_calendar(selectedFullDateSmall.getDay())}`))}</p>
        <img onClick={next} className={dateControlSCSS.right_arrow + " " + (more && dateControlSCSS.active)}
             src={imgRightArrow} alt={"right arrow"}/>
        {!moreJournal && <div onClick={buttonDateControl}
                              className={dateControlSCSS.button + " " + (more && dateControlSCSS.active)}>
            <p>{showCountCurrent.current.text}</p>
        </div>}
    </div>
}

export default DateControl;
