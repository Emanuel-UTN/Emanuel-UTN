export interface Project {
    id: string;
    images: string[];
    tags: string[];
    githubUrl?: string;
    githubUrls?: { name: string; url: string }[];
    demoUrl?: string;
}

export const projectsData: Project[] = [
    {
        id: "eco-park",
        images: [
            "projects/eco-park.png",
            "projects/eco-park/img-1.png",
            "projects/eco-park/img-2.jpg",
            "projects/eco-park/img-3.jpg",
            "projects/eco-park/img-4.jpg",
            "projects/eco-park/img-5.jpg",
            "projects/eco-park/img-6.jpg",
            "projects/eco-park/img-7.jpg",
            "projects/eco-park/img-8.jpg",
            "projects/eco-park/img-9.jpg"
        ],
        tags: ["Python", "SQL", "JavaScript", "HTML5", "CSS", "DJango", "React", "Vite", "SQLite", "TDD"],
        githubUrl: "https://github.com/SebastianSidorowicz/ISW_Grupo2_2025_4k1/tree/main/TrabajosPracticos/TP_6/TDDInscribirseActividad"
    },{
        id: "animes",
        images: [
            "projects/animes.png",
            "projects/animes/img-2.png",
            "projects/animes/img-3.png",
            "projects/animes/img-4.png",
            "projects/animes/img-5.png",
            "projects/animes/img-6.png",
            "projects/animes/img-7.png"
        ],
        tags: ["JavaScript", "HTML5", "CSS", "SQL", "Express.js", "Node.js", "Vite", "React", "SQLite"],
        githubUrls: [
            { "name": "Frontend", "url": "https://github.com/Emanuel-UTN/anime-frontend" },
            { "name": "Backend", "url": "https://github.com/Emanuel-UTN/anime-backend" }
        ],
        demoUrl: "https://manu-games.itch.io/animes-app"
    },{
        id: "sports-complex",
        images: [
            "projects/sports-complex.jfif",
            "projects/sports-complex/img-1.png",
            "projects/sports-complex/img-2.jpg",
            "projects/sports-complex/img-3.jpg",
            "projects/sports-complex/img-4.jpg",
            "projects/sports-complex/img-5.jpg",
            "projects/sports-complex/img-6.jpg",
            "projects/sports-complex/img-7.jpg",
            "projects/sports-complex/img-8.jpg",
            "projects/sports-complex/img-9.jpg",
            "projects/sports-complex/img-10.jpg",
            "projects/sports-complex/img-11.jpg",
            "projects/sports-complex/img-12.jpg",
            "projects/sports-complex/img-13.jpg",
            "projects/sports-complex/img-14.jpg"
        ],
        tags: ["Python", "JavaScript", "HTML5", "CSS", "SQL", "Flask", "SQLite", "Mercado Pago"],
        githubUrl: "https://github.com/Emanuel-UTN/TP-Canchas-DAO"
    },{
        id: "proyecto-quimera",
        images: [
            "projects/proyecto-quimera.png",
            "projects/proyecto-quimera/img-1.jpg",
            "projects/proyecto-quimera/img-2.jpg",
            "projects/proyecto-quimera/img-3.jpg",
            "projects/proyecto-quimera/img-4.jpg",
            "projects/proyecto-quimera/img-5.jpg",
            "projects/proyecto-quimera/img-6.jpg",
            "projects/proyecto-quimera/img-7.jpg"
        ],
        tags: ["C#", "Unity", "BFS", "DFS"],
        githubUrl: "https://github.com/Emanuel-UTN/Creatividad"
    },{
        id: "emission-tracker",
        images: [
            "projects/emission-tracker.jfif"
        ],
        tags: ["Python", "CodeCarbon", "Ollama", "Pandas"],
        githubUrl: "https://github.com/juanjoowendler/CO-Emissions-Tracking-for-Ollama-AI-using-CodeCarbon"
    },{
        id: "vehicle-management",
        images: [
            "projects/vehicle-management.jfif",
            "projects/vehicle-management/img-1.png"
        ],
        tags: ["Java", "Spring", "Hibernate JPA", "SQL", "SQLite"],
        githubUrl: "https://github.com/Emanuel-UTN/portfolio-backend"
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