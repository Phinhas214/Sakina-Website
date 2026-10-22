import { Timeline, TimelineRow, TimelineMap } from "../components";
import { TIMELINE } from "../data/timeline.js";


export default function HistoricalTimeline() {
    return (
        <>
            <Timeline>
                {TIMELINE.map((row) => (
                    <TimelineRow key={row.year} year={row.year} us={row.us} za={row.za} />
                ))}
            </Timeline>
            <TimelineMap rows={TIMELINE} />
        </>
    );
}
