import { useEffect, useState } from "react";

const useProjectCount = () => {
    const [projectCount, setProjectCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProjects = async () => {
            try {
                const projects = await fetchProjects();
                setProjectCount(projects.length);
            } catch (error) {
                console.error("Failed to fetch projects:", error);
            } finally {
                setLoading(false);
            }
        };

        loadProjects();
    }, []);
    return { projectCount, loading };
}
export default useProjectCount;