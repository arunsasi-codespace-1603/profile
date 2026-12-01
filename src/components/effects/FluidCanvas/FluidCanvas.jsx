
import "./FluidCanvas.scss";

import * as THREE from "three";
import { useEffect, useRef } from "react";

import vertexShader from "./shaders/vertexShader";
import fragmentShader from "./shaders/fragmentShader";

export default function FluidCanvas({
    image,
    className = "",
}) {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;

        if (!container || !image) return;

        let disposed = false;
        let started = false;
        let animationFrameId;
        let texture;
        let material;
        let geometry;
        let renderer;
        let resizeObserver;
        let scene;
        let timer;

        let lastWidth = 0;
        let lastHeight = 0;
        let lastPixelRatio = 0;

        const mouse = new THREE.Vector2(-10, -10);

        let strength = 0;
        let strengthTarget = 0;

        function initializeCanvas() {
            if (disposed || started) return;
            started = true;

            scene = new THREE.Scene();

            const camera = new THREE.OrthographicCamera(
                -1, 1, 1, -1, 0.1, 10
            );

            camera.position.z = 1;

            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
            });

            renderer.setPixelRatio(
                Math.min(window.devicePixelRatio || 1, 2)
            );

            renderer.setSize(1, 1, false);

            renderer.domElement.style.display = "block";
            renderer.domElement.style.width = "100%";
            renderer.domElement.style.height = "100%";

            container.appendChild(renderer.domElement);

            function resize() {
                if (disposed || !renderer) return;

                const width = container.clientWidth;
                const height = container.clientHeight;

                if (!width || !height) return;

                const pixelRatio = Math.min(
                    window.devicePixelRatio || 1, 2
                );

                if (
                    width === lastWidth &&
                    height === lastHeight &&
                    pixelRatio === lastPixelRatio
                ) {
                    return;
                }

                lastWidth = width;
                lastHeight = height;
                lastPixelRatio = pixelRatio;

                renderer.setPixelRatio(pixelRatio);
                renderer.setSize(width, height, false);

                if (material) {
                    material.uniforms.uResolution.value.set(
                        width, height
                    );
                }
            }

            const handleResize = () => resize();

            window.addEventListener("resize", handleResize);

            const loader = new THREE.TextureLoader();
            loader.setCrossOrigin("anonymous");

            loader.load(
                image,
                (loadedTexture) => {
                    if (disposed) {
                        loadedTexture.dispose();
                        return;
                    }

                    texture = loadedTexture;
                    texture.colorSpace = THREE.SRGBColorSpace;
                    texture.minFilter = THREE.LinearFilter;
                    texture.magFilter = THREE.LinearFilter;
                    texture.generateMipmaps = true;
                    texture.anisotropy =
                        renderer.capabilities.getMaxAnisotropy();

                    material = new THREE.ShaderMaterial({
                        uniforms: {
                            uTexture: { value: texture },
                            uTime: { value: 0 },
                            uStrength: { value: 0 },
                            uGrain: { value: 0.06 },
                            uMouse: { value: mouse },
                            uResolution: {
                                value: new THREE.Vector2(1, 1),
                            },
                            uImageSize: {
                                value: new THREE.Vector2(
                                    texture.image.width,
                                    texture.image.height
                                ),
                            },
                        },
                        vertexShader,
                        fragmentShader,
                    });

                    geometry = new THREE.PlaneGeometry(2, 2);

                    scene.add(
                        new THREE.Mesh(geometry, material)
                    );

                    resize();
                },
                undefined,
                (error) => {
                    if (!disposed) {
                        console.error(
                            "Fluid image loading failed:",
                            image,
                            error
                        );
                    }
                }
            );

            function handlePointerMove(event) {
                const rect = container.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                mouse.set(
                    (event.clientX - rect.left) / rect.width,
                    1 - (event.clientY - rect.top) / rect.height
                );

                strengthTarget = 1;
            }

            function handlePointerLeave() {
                strengthTarget = 0;
            }

            container.addEventListener(
                "pointermove", handlePointerMove
            );

            container.addEventListener(
                "pointerleave", handlePointerLeave
            );

            timer = new THREE.Timer();

            function animate() {
                if (disposed) return;

                animationFrameId = requestAnimationFrame(animate);

                timer.update();

                strength += (strengthTarget - strength) * 0.06;

                if (material) {
                    material.uniforms.uTime.value =
                        timer.getElapsed();

                    material.uniforms.uStrength.value = strength;
                    material.uniforms.uMouse.value.copy(mouse);

                    renderer.render(scene, camera);
                }
            }

            animate();

            // Keep references for proper cleanup.
            cleanupCanvas = () => {
                window.removeEventListener("resize", handleResize);

                container.removeEventListener(
                    "pointermove", handlePointerMove
                );

                container.removeEventListener(
                    "pointerleave", handlePointerLeave
                );

                cancelAnimationFrame(animationFrameId);

                timer?.dispose();
                geometry?.dispose();
                material?.dispose();
                texture?.dispose();
                renderer?.dispose();

                if (renderer?.domElement.parentNode === container) {
                    container.removeChild(renderer.domElement);
                }
            };
        }

        let cleanupCanvas = () => { };

        // Start Three.js only when the canvas is near the viewport.
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    initializeCanvas();
                    observer.disconnect();
                }
            },
            {
                rootMargin: "200px 0px",
            }
        );

        observer.observe(container);

        return () => {
            disposed = true;
            observer.disconnect();
            resizeObserver?.disconnect();
            cleanupCanvas();
        };
    }, [image]);

    return (
        <div
            ref={containerRef}
            className={`fluid-canvas ${className}`}
        />
    );
}
