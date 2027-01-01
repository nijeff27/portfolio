interface Photo {
    file: string;
    alt: string;
    caption?: string;
}

type Link = { name: string; icon: string; url: string };

interface Skill {
    name: string;
    icon: string;
    text: string;
}

interface Song {
    song: string;
    artist: string;
    url: string;
    cover: string;
}

// TODO: swap in real photos
export const PHOTOS: Photo[] = [
    { file: "photos/photo-1.jpg", alt: "Oops! Need to add it", caption: "Oops! Need to add it" },
    { file: "photos/photo-2.jpg", alt: "Oops! Need to add it", caption: "Oops! Need to add it" },
    { file: "photos/photo-3.jpg", alt: "Oops! Need to add it", caption: "Oops! Need to add it" },
    { file: "photos/photo-4.jpg", alt: "Oops! Need to add it", caption: "Oops! Need to add it" },
];

export const LINKS: Link[] = [
    { name: "GitHub", icon: "github-light", url: "https://www.github.com/nijeff27" },
    {
        name: "Hack Club",
        icon: "https://cdn.simpleicons.org/hackclub/white",
        url: "https://scrapbook.hackclub.com/jni27",
    },
    {
        name: "ORCID",
        icon: "https://cdn.simpleicons.org/orcid/white",
        url: "https://orcid.org/0009-0008-1294-6203",
    },
    {
        name: "ListenBrainz",
        icon: "listenbrainz-light",
        url: "https://listenbrainz.org/user/jni27",
    },
    { name: "Instagram", icon: "instagram-light", url: "https://www.instagram.com/jni_27" },
    {
        name: "LinkedIn",
        icon: "linkedin-light",
        url: "https://www.linkedin.com/in/jeffrey-ni-38a99a424/",
    },
];

export const SKILLS: Skill[] = [
    {
        name: "Python",
        icon: "python",
        text: "Advanced knowledge, especially with data science libraries like <code>numpy</code>, <code>pandas</code>, and <code>matplotlib</code>. Utilized in my research projects and passion projects.",
    },
    {
        name: "Docker",
        icon: "docker",
        text: 'Advanced knowledge; used for running a major part of my <a href="#homelab">homelab infrastructure</a>.',
    },
    {
        name: "LaTeX",
        icon: "latex",
        text: "Advanced knowledge; writing PSETs and my research paper has taken me far...",
    },
];

// Section id in index.html: the song its title opens
export const SONGS: Record<string, Song> = {
    about: {
        song: "KNOW ABOUT ME",
        artist: "NMIXX",
        url: "https://www.youtube.com/watch?v=aFrQIJ5cbRc",
        cover: "https://musicbrainz.org/release-group/4d566dec-e72a-49b2-a48e-28ded2832fc1",
    },
};
