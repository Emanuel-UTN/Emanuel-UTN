export interface Project {
    id: string;
    images: string[];
    tags: string[];
    githubUrl?: string;
    demoUrl?: string;
}

export const projectsData: Project[] = [
    {
        id: "emission-tracker",
        images: [
            "projects/emission-tracker.jfif"
        ],
        tags: ["Python", "CodeCarbon", "Ollama", "Pandas"],
        githubUrl: "https://github.com/juanjoowendler/CO-Emissions-Tracking-for-Ollama-AI-using-CodeCarbon"
    },{
        id: "greenhouse-control-system",
        "images": [
            "projects/greenhouse-control-system.jfif",
            "projects/greenhouse-control-system/img-1.png",
            "projects/greenhouse-control-system/img-2.jpeg",
            "projects/greenhouse-control-system/img-3.jpeg"
        ],
        "tags": ["C++", "ESP32", "Wokwi", "Telegram"],
        githubUrl: "https://github.com/juanjoowendler/ESP-32"
    }
]