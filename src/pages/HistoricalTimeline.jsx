import { Timeline, TimelineRow } from "../components";


export default function HistoricalTimeline() {
    return (
        <>
            <Timeline>
                <TimelineRow year="1950" za={{ title: "Group Areas Act", meta: "3 linked stories" }} />
                <TimelineRow
                    year="1955"
                    us={{ title: "Montgomery bus boycott", meta: "2 linked stories" }}
                    za={{ title: "Congress of the People, Kliptown", meta: "1 linked story" }}
                />
                <TimelineRow
                    year="1960"
                    us={{ title: "Greensboro sit-ins" }}
                    za={{ title: "Sharpeville massacre", meta: "1 linked story" }}
                />
                <TimelineRow year="1963" us={{ title: "March on Washington" }} />
            </Timeline>
        </>
    );
}