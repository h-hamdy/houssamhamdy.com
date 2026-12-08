export type TechnologyIcon = {
  label: string;
  icon: string;
  color: string;
  darkIcon?: string;
};

export const TECHNOLOGY_ICONS: Readonly<Record<string, TechnologyIcon>> = {
  "TypeScript": {
    "label": "TypeScript",
    "icon": "/icons/technologies/typescript.svg",
    "color": "#3178C6"
  },
  "JavaScript": {
    "label": "JavaScript",
    "icon": "/icons/technologies/javascript.svg",
    "color": "#EAB308"
  },
  "Next.js": {
    "label": "Next.js",
    "icon": "/icons/technologies/nextjs.svg",
    "color": "#111827",
    "darkIcon": "/icons/technologies/nextjs-dark.svg"
  },
  "NestJS": {
    "label": "NestJS",
    "icon": "/icons/technologies/nestjs.svg",
    "color": "#E0234E"
  },
  "React": {
    "label": "React",
    "icon": "/icons/technologies/react.svg",
    "color": "#087EA4"
  },
  "PostgreSQL": {
    "label": "PostgreSQL",
    "icon": "/icons/technologies/postgresql.svg",
    "color": "#4169E1"
  },
  "Prisma": {
    "label": "Prisma",
    "icon": "/icons/technologies/prisma.svg",
    "color": "#2D3748",
    "darkIcon": "/icons/technologies/prisma-dark.svg"
  },
  "Redis": {
    "label": "Redis",
    "icon": "/icons/technologies/redis.svg",
    "color": "#DC382D"
  },
  "BullMQ": {
    "label": "BullMQ",
    "icon": "/icons/technologies/bullmq.svg",
    "color": "#D97706"
  },
  "Gotenberg": {
    "label": "Gotenberg",
    "icon": "/icons/technologies/gotenberg.svg",
    "color": "#D04444"
  },
  "Docker": {
    "label": "Docker",
    "icon": "/icons/technologies/docker.svg",
    "color": "#2496ED"
  },
  "Nginx": {
    "label": "Nginx",
    "icon": "/icons/technologies/nginx.svg",
    "color": "#009639"
  },
  "Linux": {
    "label": "Linux",
    "icon": "/icons/technologies/linux.svg",
    "color": "#B7791F"
  },
  "C": {
    "label": "C",
    "icon": "/icons/technologies/c.svg",
    "color": "#A8B9CC"
  },
  "C++": {
    "label": "C++",
    "icon": "/icons/technologies/cpp.svg",
    "color": "#00599C"
  },
  "Python": {
    "label": "Python",
    "icon": "/icons/technologies/python.svg",
    "color": "#3776AB"
  },
  "Git": {
    "label": "Git",
    "icon": "/icons/technologies/git.svg",
    "color": "#F05032"
  },
  "GitHub": {
    "label": "GitHub",
    "icon": "/icons/technologies/github.svg",
    "color": "#24292F",
    "darkIcon": "/icons/technologies/github-dark.svg"
  },
  "Tailwind CSS": {
    "label": "Tailwind CSS",
    "icon": "/icons/technologies/tailwindcss.svg",
    "color": "#06B6D4"
  },
  "shadcn/ui": {
    "label": "shadcn/ui",
    "icon": "/icons/technologies/shadcnui.svg",
    "color": "#171717",
    "darkIcon": "/icons/technologies/shadcnui-dark.svg"
  },
  "Node.js": {
    "label": "Node.js",
    "icon": "/icons/technologies/nodejs.svg",
    "color": "#339933"
  },
  "Express": {
    "label": "Express",
    "icon": "/icons/technologies/express.svg",
    "color": "#303030",
    "darkIcon": "/icons/technologies/express-dark.svg"
  },
  "Socket.IO": {
    "label": "Socket.IO",
    "icon": "/icons/technologies/socketio.svg",
    "color": "#303030",
    "darkIcon": "/icons/technologies/socketio-dark.svg"
  },
  "Vite": {
    "label": "Vite",
    "icon": "/icons/technologies/vite.svg",
    "color": "#646CFF"
  },
  "MariaDB": {
    "label": "MariaDB",
    "icon": "/icons/technologies/mariadb.svg",
    "color": "#C0765A"
  },
  "WordPress": {
    "label": "WordPress",
    "icon": "/icons/technologies/wordpress.svg",
    "color": "#21759B"
  },
  "Adminer": {
    "label": "Adminer",
    "icon": "/icons/technologies/adminer.svg",
    "color": "#34567C"
  },
  "Debian": {
    "label": "Debian",
    "icon": "/icons/technologies/debian.svg",
    "color": "#A81D33"
  },
  "Ubuntu": {
    "label": "Ubuntu",
    "icon": "/icons/technologies/ubuntu.svg",
    "color": "#E95420"
  },
  "AWS": {
    "label": "AWS",
    "icon": "/icons/technologies/aws.svg",
    "color": "#D97706"
  },
  "Vercel": {
    "label": "Vercel",
    "icon": "/icons/technologies/vercel.svg",
    "color": "#171717",
    "darkIcon": "/icons/technologies/vercel-dark.svg"
  },
  "Railway": {
    "label": "Railway",
    "icon": "/icons/technologies/railway.svg",
    "color": "#5B21B6"
  },
  "DigitalOcean": {
    "label": "DigitalOcean",
    "icon": "/icons/technologies/digitalocean.svg",
    "color": "#0080FF"
  },
  "Swagger": {
    "label": "Swagger",
    "icon": "/icons/technologies/swagger.svg",
    "color": "#85A500"
  },
  "JWT": {
    "label": "JWT",
    "icon": "/icons/technologies/jwt.svg",
    "color": "#B453A9"
  },
  "WhatsApp": {
    "label": "WhatsApp",
    "icon": "/icons/technologies/whatsapp.svg",
    "color": "#128C4A"
  },
  "ElevenLabs": {
    "label": "ElevenLabs",
    "icon": "/icons/technologies/elevenlabs.svg",
    "color": "#262626",
    "darkIcon": "/icons/technologies/elevenlabs-dark.svg"
  },
  "Deepgram": {
    "label": "Deepgram",
    "icon": "/icons/technologies/deepgram.svg",
    "color": "#00896C"
  },
  "Google Sheets": {
    "label": "Google Sheets",
    "icon": "/icons/technologies/googlesheets.svg",
    "color": "#0F9D58"
  },
  "Google Cloud": {
    "label": "Google Cloud",
    "icon": "/icons/technologies/googlecloud.svg",
    "color": "#4285F4"
  },
  "Zod": {
    "label": "Zod",
    "icon": "/icons/technologies/zod.svg",
    "color": "#3068B7"
  },
  "Solidity": {
    "label": "Solidity",
    "icon": "/icons/technologies/solidity.svg",
    "color": "#363636",
    "darkIcon": "/icons/technologies/solidity-dark.svg"
  },
  "Rust": {
    "label": "Rust",
    "icon": "/icons/technologies/rust.svg",
    "color": "#B7410E"
  },
  "HTML": {
    "label": "HTML",
    "icon": "/icons/technologies/html5.svg",
    "color": "#E34F26"
  },
  "CSS": {
    "label": "CSS",
    "icon": "/icons/technologies/css3.svg",
    "color": "#1572B6"
  },
  "CMake": {
    "label": "CMake",
    "icon": "/icons/technologies/cmake.svg",
    "color": "#064F8C"
  },
  "Bash": {
    "label": "Bash",
    "icon": "/icons/technologies/bash.svg",
    "color": "#4EAA25"
  },
  "Markdown": {
    "label": "Markdown",
    "icon": "/icons/technologies/markdown.svg",
    "color": "#334155",
    "darkIcon": "/icons/technologies/markdown-dark.svg"
  },
  "MDX": {
    "label": "MDX",
    "icon": "/icons/technologies/mdx.svg",
    "color": "#D97706"
  },
  "OpenSSL": {
    "label": "OpenSSL",
    "icon": "/icons/technologies/openssl.svg",
    "color": "#721412"
  },
  "Figma": {
    "label": "Figma",
    "icon": "/icons/technologies/figma.svg",
    "color": "#F24E1E"
  },
  "Jira": {
    "label": "Jira",
    "icon": "/icons/technologies/jira.svg",
    "color": "#0052CC"
  },
  "Postman": {
    "label": "Postman",
    "icon": "/icons/technologies/postman.svg",
    "color": "#FF6C37"
  },
  "RabbitMQ": {
    "label": "RabbitMQ",
    "icon": "/icons/technologies/rabbitmq.svg",
    "color": "#FF6600"
  },
  "Drizzle": {
    "label": "Drizzle",
    "icon": "/icons/technologies/drizzle.svg",
    "color": "#789B14"
  },
  "SQLite": {
    "label": "SQLite",
    "icon": "/icons/technologies/sqlite.svg",
    "color": "#003B57"
  },
  "MySQL": {
    "label": "MySQL",
    "icon": "/icons/technologies/mysql.svg",
    "color": "#4479A1"
  },
  "p5.js": {
    "label": "p5.js",
    "icon": "/icons/technologies/p5js.svg",
    "color": "#ED225D"
  },
  "Chakra UI": {
    "label": "Chakra UI",
    "icon": "/icons/technologies/chakraui.svg",
    "color": "#319795"
  },
  "Framer Motion": {
    "label": "Framer Motion",
    "icon": "/icons/technologies/framer.svg",
    "color": "#0055FF"
  },
  "MiniLibX": {
    "label": "MiniLibX",
    "icon": "/icons/technologies/minilibx.svg",
    "color": "#7C3AED"
  },
  "HTTP": {
    "label": "HTTP",
    "icon": "/icons/technologies/http.svg",
    "color": "#2563EB"
  },
  "TCP": {
    "label": "TCP",
    "icon": "/icons/technologies/tcp.svg",
    "color": "#0E7490"
  },
  "POSIX": {
    "label": "POSIX",
    "icon": "/icons/technologies/posix.svg",
    "color": "#475569"
  },
  "CGI": {
    "label": "CGI",
    "icon": "/icons/technologies/cgi.svg",
    "color": "#64748B"
  },
  "SQL": {
    "label": "SQL",
    "icon": "/icons/technologies/sql.svg",
    "color": "#2563EB"
  },
  "Groq": {
    "label": "Groq",
    "icon": "/icons/technologies/groq.svg",
    "color": "#C2410C"
  },
  "360dialog": {
    "label": "360dialog",
    "icon": "/icons/technologies/360dialog.svg",
    "color": "#0D9488"
  },
  "OAuth2": {
    "label": "OAuth2",
    "icon": "/icons/technologies/oauth2.svg",
    "color": "#475569"
  },
  "AI": {
    "label": "AI",
    "icon": "/icons/technologies/ai.svg",
    "color": "#9333EA"
  },
  "Java": {
    "label": "Java",
    "icon": "/icons/technologies/java.svg",
    "color": "#B45309"
  },
  "Raycasting": {
    "label": "Raycasting",
    "icon": "/icons/technologies/raycasting.svg",
    "color": "#7C3AED"
  },
  "DTMF": {
    "label": "DTMF",
    "icon": "/icons/technologies/dtmf.svg",
    "color": "#475569"
  }
};

const aliases: Readonly<Record<string, string>> = {
  "typescript": "TypeScript",
  "javascript": "JavaScript",
  "js": "JavaScript",
  "next.js": "Next.js",
  "nextjs": "Next.js",
  "next": "Next.js",
  "nestjs": "NestJS",
  "nest.js": "NestJS",
  "react": "React",
  "react.js": "React",
  "reactjs": "React",
  "postgresql": "PostgreSQL",
  "postgres": "PostgreSQL",
  "psql": "PostgreSQL",
  "prisma": "Prisma",
  "prisma orm": "Prisma",
  "redis": "Redis",
  "bullmq": "BullMQ",
  "bull mq": "BullMQ",
  "gotenberg": "Gotenberg",
  "docker": "Docker",
  "docker compose": "Docker",
  "docker-compose": "Docker",
  "nginx": "Nginx",
  "linux": "Linux",
  "unix": "Linux",
  "c": "C",
  "c++": "C++",
  "cpp": "C++",
  "c++98": "C++",
  "c++11": "C++",
  "c++17": "C++",
  "c++20": "C++",
  "python": "Python",
  "git": "Git",
  "github": "GitHub",
  "tailwind css": "Tailwind CSS",
  "tailwindcss": "Tailwind CSS",
  "tailwind": "Tailwind CSS",
  "shadcn/ui": "shadcn/ui",
  "shadcnui": "shadcn/ui",
  "shadcn": "shadcn/ui",
  "node.js": "Node.js",
  "nodejs": "Node.js",
  "node": "Node.js",
  "express": "Express",
  "express.js": "Express",
  "expressjs": "Express",
  "socket.io": "Socket.IO",
  "socketio": "Socket.IO",
  "vite": "Vite",
  "mariadb": "MariaDB",
  "wordpress": "WordPress",
  "adminer": "Adminer",
  "debian": "Debian",
  "ubuntu": "Ubuntu",
  "aws": "AWS",
  "amazon web services": "AWS",
  "vercel": "Vercel",
  "railway": "Railway",
  "digitalocean": "DigitalOcean",
  "swagger": "Swagger",
  "openapi": "Swagger",
  "jwt": "JWT",
  "json web tokens": "JWT",
  "whatsapp": "WhatsApp",
  "whatsapp business api": "WhatsApp",
  "whatsapp api": "WhatsApp",
  "elevenlabs": "ElevenLabs",
  "deepgram": "Deepgram",
  "google sheets": "Google Sheets",
  "googlesheets": "Google Sheets",
  "google sheets api": "Google Sheets",
  "google cloud": "Google Cloud",
  "googlecloud": "Google Cloud",
  "gcp": "Google Cloud",
  "zod": "Zod",
  "solidity": "Solidity",
  "rust": "Rust",
  "html": "HTML",
  "html5": "HTML",
  "css": "CSS",
  "css3": "CSS",
  "cmake": "CMake",
  "bash": "Bash",
  "gnu bash": "Bash",
  "shell": "Bash",
  "markdown": "Markdown",
  "mdx": "MDX",
  "openssl": "OpenSSL",
  "figma": "Figma",
  "jira": "Jira",
  "postman": "Postman",
  "rabbitmq": "RabbitMQ",
  "drizzle": "Drizzle",
  "drizzle orm": "Drizzle",
  "sqlite": "SQLite",
  "mysql": "MySQL",
  "p5.js": "p5.js",
  "p5js": "p5.js",
  "chakra ui": "Chakra UI",
  "chakraui": "Chakra UI",
  "framer motion": "Framer Motion",
  "framer": "Framer Motion",
  "minilibx": "MiniLibX",
  "mlx": "MiniLibX",
  "http": "HTTP",
  "rest": "HTTP",
  "rest api": "HTTP",
  "rest apis": "HTTP",
  "http/1.1": "HTTP",
  "https": "HTTP",
  "tcp": "TCP",
  "sockets": "TCP",
  "tcp sockets": "TCP",
  "websockets": "TCP",
  "websocket": "TCP",
  "networking": "TCP",
  "posix": "POSIX",
  "threads": "POSIX",
  "mutexes": "POSIX",
  "posix threads": "POSIX",
  "processes": "POSIX",
  "signals": "POSIX",
  "cgi": "CGI",
  "sql": "SQL",
  "groq": "Groq",
  "360dialog": "360dialog",
  "oauth2": "OAuth2",
  "oauth": "OAuth2",
  "oauth 2.0": "OAuth2",
  "ai": "AI",
  "llm": "AI",
  "llms": "AI",
  "stt": "AI",
  "tts": "AI",
  "ai voice agents": "AI",
  "java": "Java",
  "raycasting": "Raycasting",
  "computer graphics": "Raycasting",
  "dtmf": "DTMF"
};

const iconsByLabel = new Map(
  Object.values(TECHNOLOGY_ICONS).map(icon => [icon.label.toLowerCase(), icon]),
);
const aliasesByLabel = new Map(Object.entries(aliases));

export function getTechnologyIcon(technology: string): TechnologyIcon | undefined {
  const normalized = technology.trim().toLowerCase();
  const canonical = aliasesByLabel.get(normalized)?.toLowerCase() ?? normalized;
  return iconsByLabel.get(canonical);
}
