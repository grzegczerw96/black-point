// SITE CONTENT: the Black Point theme (brand, roster, profiles, projects) and the helpers that derive each
// photographer's pictures and profile from it. site.js picks the theme by its id.

const themes = [
    {
        id: "blackpoint",
        brand: "BLACK POINT",
        title: "Photographers",
        accent: "#E8DCC4",
        // bronze title: white names on it 3.58:1, it on the background 5.23:1
        titleColor: "#99855D",
        seed: "anchor",
        grayscale: true,
        nav: ["Our team", "Projects", "Studio", "Contact"],
        // where the menu links go
        navLinks: ["team.html", "projects.html", "studio.html", "contact.html"],
        // body type; display type stays Anybody
        fontBody: '"Instrument Sans", "General Sans", "Helvetica Neue", Arial, sans-serif',
        // all photos live in the project (img/team, img/work; authors in img/CREDITS.md)
        localPhotos: true,
        // the picture of each photographer's own project, where it differs from img/team
        photos: {
            "Rex Calloway": "img/rex-calloway-low-season.jpg",
            "Nina Sorrento": "img/work/ash-delgado-0.jpg",
            "Dex Margolin": "img/work/rex-calloway-4.jpg",
            "Vera Kowalska": "img/work/vera-kowalska-1.jpg",
            "Ash Delgado": "img/team/bartholomew-kane.jpg",
            "Bartholomew Kane": "img/work/ash-delgado-6.jpg",
            "Lola Vandermeer": "img/work/zane-holloway-1.jpg",
            "Mila Petrović": "img/work/mila-petrovic-1.jpg",
            "Greta Lindmark": "img/team/nina-sorrento.jpg"
        },
        // upright pictures: where the subject sits when the frame crops them
        photoPos: {
            "img/work/mila-petrovic-1.jpg": "50% 45%"
        },
        // a picture that now belongs to someone else's project is replaced in the gallery it came from
        galleryLoans: {
            "rex-calloway-4": "img/team/dex-margolin.jpg",
            "greta-lindmark-6": "img/team/greta-lindmark.jpg",
            "ash-delgado-6": "img/team/ash-delgado.jpg",
            "vera-kowalska-1": "img/team/vera-kowalska.jpg",
            "zane-holloway-1": "img/team/lola-vandermeer.jpg"
        },
        description: "Meet the photographers of Black Point. Explore portraits, campaigns and quiet documentary work from image makers shaping light in mono.",
        roster: ["Rex Calloway", "Nina Sorrento", "Dex Margolin", "Vera Kowalska", "Ash Delgado", "Bartholomew Kane", "Lola Vandermeer", "Ivo Ruskin", "Mila Petrović", "Zane Holloway", "Greta Lindmark", "Cyrus Abernathy"],
        // PROFILE PAGES: one entry per roster name, same order. Clients are fictional.
        profile: {
            role: "Photographer",
            back: "Home",
            backHref: "home.html",
            next: "Next photographer",
            work: "Selected work",
            people: [
                { city: "Lisbon", focus: ["Portrait", "Editorial"], clients: ["Mono Journal", "Atelier Vey", "North Wool"], bio: "Rex photographs people the way they stand when nobody is directing them. Long lenses, short sessions and a habit of shooting the moment after the pose." },
                { city: "Milan", focus: ["Fashion", "Campaign"], clients: ["Casa Orsi", "Lumen Press", "Halden"], bio: "Nina builds pictures out of shadow first and light second. Her campaigns feel like stills from films that were never made." },
                { city: "New York", focus: ["Documentary", "Music"], clients: ["Kaze Records", "Salt Magazine", "Fable & Co"], bio: "Dex spent a decade on tour buses and backstage corridors. He still works like a reporter: one body, two primes, no assistants." },
                { city: "Warsaw", focus: ["Portrait", "Still life"], clients: ["Oro Studio", "Mono Journal", "Brzask"], bio: "Vera treats a face like an object and an object like a face. Patient, symmetrical frames lit with a single window and a lot of waiting." },
                { city: "Mexico City", focus: ["Street", "Editorial"], clients: ["Atlas Weekly", "Ciudad Norte", "Kinbo"], bio: "Ash walks fifteen kilometres a day with a compact camera. The city does the styling, the light does the casting." },
                { city: "London", focus: ["Campaign", "Automotive"], clients: ["Vantage Motors", "Halden", "Grey Atlas"], bio: "Bartholomew shoots machines with the tenderness usually saved for portraits. Precise, cold and quietly romantic." },
                { city: "Antwerp", focus: ["Fashion", "Beauty"], clients: ["Maison Lier", "Lumen Press", "Ode"], bio: "Lola's studio is a white box and a black cloth. Everything else is gesture, skin and the edge of a sleeve." },
                { city: "Oslo", focus: ["Landscape", "Architecture"], clients: ["Nordhaus", "Fjell & Co", "Mono Journal"], bio: "Ivo waits for weather the way others wait for talent. His buildings and coastlines are photographed in the last ten minutes of light." },
                { city: "Belgrade", focus: ["Documentary", "Portrait"], clients: ["Atlas Weekly", "Salt Magazine", "Reka"], bio: "Mila follows small communities for years before publishing a single frame. Her portraits carry the trust that takes." },
                { city: "Los Angeles", focus: ["Music", "Campaign"], clients: ["Kaze Records", "Palm Static", "Halden"], bio: "Zane shoots album covers, tour posters and the odd perfume film. Hard flash, deep blacks and zero retouching on skin." },
                { city: "Copenhagen", focus: ["Interiors", "Still life"], clients: ["Nordhaus", "Ode", "Atelier Vey"], bio: "Greta photographs rooms as if someone just left them. Furniture brands hire her for calm, magazines hire her for mood." },
                { city: "Marseille", focus: ["Editorial", "Travel"], clients: ["Salt Magazine", "Ciudad Norte", "Fable & Co"], bio: "Cyrus works between the Mediterranean and the Atlantic, on film whenever the budget allows. Sun, salt and a lot of grain." }
            ],
            // one project per photographer, same order as the roster: the one source for Home, the profiles and Projects
            projects: [
                { title: "Low Season", client: "Mono Journal", year: 2025, line: "A mountain resort in February. Nobody on the slopes, everybody at the window." },
                { title: "Night Ferry", client: "Casa Orsi", year: 2024, line: "A campaign shot between two crossings, with what was left of the evening." },
                { title: "White Noise", client: "Fable & Co", year: 2025, line: "A band off the road: empty cafés and slow mornings, shot with the same two primes as the tour." },
                { title: "Interior No.4", client: "Oro Studio", year: 2025, line: "A desk photographed like a face, in the same window light, for a whole winter." },
                { title: "On Foot", client: "Ciudad Norte", year: 2023, line: "One city, on foot, every day for a season. Rooftops, crossings and nobody posing." },
                { title: "Long Haul", client: "Vantage Motors", year: 2026, line: "A transport campaign shot from one bridge: rails, tankers and the last light on the steel." },
                { title: "First Light", client: "Maison Lier", year: 2026, line: "A beauty story shot outdoors for once: low sun, loose hair and no white box in sight." },
                { title: "Quiet Index", client: "Fjell & Co", year: 2023, line: "The same fifteen kilometres for a year. The land did the styling, the weather did the casting." },
                { title: "Common Ground", client: "Reka", year: 2022, line: "Three years in one small community before a single frame was published." },
                { title: "Second Skin", client: "Palm Static", year: 2024, line: "A perfume film without the perfume: water, hair and zero retouching." },
                { title: "After Hours", client: "Nordhaus", year: 2023, line: "A library once the doors close: steel, glass and the last light on the shelves." },
                { title: "High Ground", client: "Ciudad Norte", year: 2025, line: "Two weeks around one volcano, on film whenever the budget allowed. Sun, ash and a lot of grain." }
            ]
        }
    }
]

const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

// Everything one profile page needs, derived from the theme (deterministic per name)
const UPRIGHT = new Set(["img/work/mila-petrovic-1.jpg"])
function profileFor(theme, index) {
    const p = theme.profile, person = p.people[index], name = theme.roster[index]
    // the first frame is the photographer's project, the rest are other jobs for their clients
    const project = p.projects[index]
    const work = Array.from({ length: 7 }, (_, k) => k === 0
        ? { title: project.title, client: project.client, year: project.year, landscape: !UPRIGHT.has(imageFor(theme, name)), img: 0 }
        : { client: person.clients[k % person.clients.length], year: 2026 - ((index + k) % 5), landscape: (index + k) % 3 === 1, img: k })
    return { name, index, ...person, role: p.role, work }
}

function galleryImage(theme, name, k, w, h) {
    if (theme.localPhotos) {
        const cover = imageFor(theme, name), key = `${slug(name)}-${k}`
        if (k === 0) return cover // the project opens the gallery
        const src = (theme.galleryLoans && theme.galleryLoans[key]) || `img/work/${key}.jpg`
        return src === cover ? `img/work/${slug(name)}-0.jpg` : src // no picture twice
    }
    const g = theme.grayscale ? "?grayscale" : ""
    return `https://picsum.photos/seed/${theme.seed}-${slug(name)}-w${k}/${w}/${h}${g}`
}

// A photographer's main picture: theme.photos where it is set, else img/team/<slug>.jpg (localPhotos). The remote
// branches below are fallbacks for a theme without local photos; seeded, so every name always gets the same picture.
function imageFor(theme, name, w = 1920, h = 1080) {
    const i = theme.roster.indexOf(name)
    if (theme.photos && theme.photos[name]) return theme.photos[name]
    if (theme.localPhotos) return `img/team/${slug(name)}.jpg`
    if (theme.images && theme.images[i]) {
        const q = w < 200 ? 30 : 80
        return `https://images.unsplash.com/${theme.images[i]}?auto=format&fit=crop&w=${w}&h=${h}&q=${q}`
    }
    const g = theme.grayscale ? "?grayscale" : ""
    return `https://picsum.photos/seed/${theme.seed}-${slug(name)}/${w}/${h}${g}`
}

// inline style for a picture that needs its own crop
const photoPos = (theme, src) => (theme.photoPos && theme.photoPos[src] ? ` style="object-position:${theme.photoPos[src]}"` : "")
