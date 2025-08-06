import React from 'react';

import currentWeekItemSCSS from "./current-week-itemSCSS.module.scss";

const CurrentWeekItem = ({
                             prevOrNextMonth,
                             numberOfFullYear,
                             numberOfDayOfWeek,
                             numberOfMonth,
                             today,
                             moreJournal,
                             selected,
                             handleSelect
                         }) => {
    return <td onClick={!moreJournal ? handleSelect : undefined}
               className={currentWeekItemSCSS.item}>
        <div
            className={currentWeekItemSCSS.number_of_week + " " + (((moreJournal && today) && currentWeekItemSCSS.todayJournal) || (!moreJournal && (((today && selected) && currentWeekItemSCSS.today + " " + currentWeekItemSCSS.selected) || (today && currentWeekItemSCSS.today) || (selected && currentWeekItemSCSS.selected) || (prevOrNextMonth && currentWeekItemSCSS.prevOrNextMonth))))}>
            <p>{numberOfDayOfWeek}</p>
            <p>{numberOfMonth}</p>
            <p>{numberOfFullYear}</p>
        </div>
        {!moreJournal && <div
            className={currentWeekItemSCSS.type_of_lesson + " " + ((prevOrNextMonth && currentWeekItemSCSS.prevOrNextMonth))}>
            <div/>
            <div/>
            <div/>
            <div/>
            <div/>
            <div/>
            <div/>
            <div/>
            <div/>
        </div>}
    </td>
}

export default CurrentWeekItem;
