import React from 'react';

import appSCSS from "../../app/app.module.scss"
import journalSCSS from "./journalSCSS.module.scss";

import CurrentWeek from "../../components/current week/list/current-week-container";

function Journal() {
    return <>
        <main className={[appSCSS.content, journalSCSS.wrap_journal].join(" ")}>
            <div className={journalSCSS.wrap_first}>
                <CurrentWeek moreJournal/>
            </div>
            <div className={journalSCSS.wrap_second}>

            </div>
        </main>
    </>
}

export default Journal;