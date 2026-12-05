const BASE_URL = process.env.PUBLIC_URL || "";

const fetchData = async (endpoint) => {
    const response = await fetch(`${BASE_URL}/db.json`);

    if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint}`);
    }

    const data = await response.json();

    if (!(endpoint in data)) {
        throw new Error(`"${endpoint}" was not found in db.json`);
    }

    return data[endpoint];
};


export const fetchHeroContent = async () => {
    return fetchData("heroBanner");
}

export const fetchProjects = async () => {
    return fetchData("projects");
}

export const fetchMenus = async () => {
    return fetchData("menu");
}

export const fetchExperience = async () => {
    return fetchData("experience");
}

export const fetchProfile = async () => {
    return fetchData("profile");
};

export const fetchFooterContent = async () => {
    return fetchData("contact");
}

export const fetchSocialMedia = async () => {
    return fetchData("socials");
}
export const fetchTravelMedia = async () => {
    return fetchData("travel");
}