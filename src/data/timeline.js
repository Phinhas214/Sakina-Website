/**
 * Historical timeline events. The timeline page and the map under it both read
 * from this list, so every map pin points at a real timeline event.
 *
 * Each side (`us` / `za`) is null or:
 *   id     — unique, used as the timeline anchor the map pin links to
 *   title  — event name
 *   place  — where the map pin goes: { name, lat, lon }
 *   source — the article the event links to: { name, url }
 */
export const TIMELINE = [
  {
    year: "1950",
    za: {
      id: "group-areas-act",
      title: "Group Areas Act",
      place: { name: "Cape Town", lat: -33.925, lon: 18.424 },
      source: { name: "South African History Online", url: "https://www.sahistory.org.za/article/group-areas-act-1950" },
    },
  },
  {
    year: "1955",
    us: {
      id: "montgomery-bus-boycott",
      title: "Montgomery bus boycott",
      place: { name: "Montgomery, Alabama", lat: 32.377, lon: -86.3 },
      source: { name: "Stanford King Institute", url: "https://kinginstitute.stanford.edu/montgomery-bus-boycott" },
    },
    za: {
      id: "congress-of-the-people",
      title: "Congress of the People, Kliptown",
      place: { name: "Kliptown, Soweto", lat: -26.277, lon: 27.886 },
      source: { name: "South African History Online", url: "https://www.sahistory.org.za/article/congress-people-and-freedom-charter" },
    },
  },
  {
    year: "1960",
    us: {
      id: "greensboro-sit-ins",
      title: "Greensboro sit-ins",
      place: { name: "Greensboro, North Carolina", lat: 36.073, lon: -79.792 },
      source: { name: "Stanford King Institute", url: "https://kinginstitute.stanford.edu/sit-ins" },
    },
    za: {
      id: "sharpeville-massacre",
      title: "Sharpeville massacre",
      place: { name: "Sharpeville", lat: -26.688, lon: 27.872 },
      source: { name: "South African History Online", url: "https://www.sahistory.org.za/article/sharpeville-massacre-21-march-1960" },
    },
  },
  {
    year: "1963",
    us: {
      id: "march-on-washington",
      title: "March on Washington",
      place: { name: "Washington, D.C.", lat: 38.889, lon: -77.035 },
      source: { name: "Stanford King Institute", url: "https://kinginstitute.stanford.edu/march-washington-jobs-and-freedom" },
    },
  },
];
