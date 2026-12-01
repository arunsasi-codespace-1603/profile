const BASE_URL = "http://localhost:3001";

export const fetchHeroContent = async () => {
    const response = await fetch(`${BASE_URL}/heroBanner`);
    if (!response.ok) {
        throw new Error("Failed to fetch Hero Content");
    }
    return response.json();
}

export const fetchProjects = async () => {
    const response = await fetch(`${BASE_URL}/projects`);
    if (!response.ok) {
        throw new Error("Failed to fetch projects");
    }
    return response.json();
}

export const fetchMenus = async () => {
    const response = await fetch(`${BASE_URL}/menu`);
    if (!response.ok) {
        throw new Error("Failed to fetch menu items");
    }
    return response.json();
}

export const fetchExperience = async () => {
    const response = await fetch(`${BASE_URL}/experience`);
    if (!response.ok) {
        throw new Error("Failed to fetch Experience");
    }
    return response.json();
}

export const fetchProfile = async () => {
    const response = await fetch(`${BASE_URL}/profile`);

    if (!response.ok) {
        throw new Error("Failed to fetch profile");
    }
    return response.json();
};

export const fetchFooterContent = async () => {
    const response = await fetch(`${BASE_URL}/contact`);
    if (!response.ok) {
        throw new Error("Failed to fetch content");
    }
    return response.json();
}

export const fetchSocialMedia = async () => {
    const response = await fetch(`${BASE_URL}/socials`);
    if (!response.ok) {
        throw new Error("Failed to fetch content");
    }
    return response.json();
}