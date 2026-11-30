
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
        let animationFrameId;
        let texture;
        let material;
        let geometry;
        let renderer;
        let resizeObserver;

        let lastWidth = 0;
        let lastHeight = 0;
        let lastPixelRatio = 0;

        const mouse = new THREE.Vector2(-10, -10);

        let strength = 0;
        let strengthTarget = 0;

        const scene = new THREE.Scene();

        const camera = new THREE.OrthographicCamera(
            -1,
            1,
            1,
            -1,
            0.1,
            10
        );

        camera.position.z = 1;

        // Create renderer.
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

        // Responsive sizing.
        function resize() {
            if (disposed || !renderer) return;

            const width = container.clientWidth;
            const height = container.clientHeight;

            if (!width || !height) return;

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            // Skip unchanged dimensions.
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
                    width,
                    height
                );
            }
        }

        // Observe container size only once.
        // resizeObserver = new ResizeObserver(() => {
        //     resize();
        // });

        // resizeObserver.observe(container);

        const handleResize = () => {
            resize();
        };

        window.addEventListener("resize", handleResize);

        // Load image texture.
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
                        uTexture: {
                            value: texture,
                        },
                        uTime: {
                            value: 0,
                        },
                        uStrength: {
                            value: 0,
                        },
                        uGrain: {
                            value: 0.06,
                        },
                        uMouse: {
                            value: mouse,
                        },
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

                const mesh = new THREE.Mesh(
                    geometry,
                    material
                );

                scene.add(mesh);

                // Apply current dimensions after loading.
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

        // Track cursor position.
        function handlePointerMove(event) {
            const rect = container.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            mouse.set(
                (event.clientX - rect.left) / rect.width,
                1 - (event.clientY - rect.top) / rect.height
            );

            strengthTarget = 1;
        }

        // Gradually stop effect when cursor leaves.
        function handlePointerLeave() {
            strengthTarget = 0;
        }

        container.addEventListener(
            "pointermove",
            handlePointerMove
        );

        container.addEventListener(
            "pointerleave",
            handlePointerLeave
        );

        // Animation loop.
        const timer = new THREE.Timer();

        function animate() {
            if (disposed) return;

            animationFrameId = requestAnimationFrame(animate);

            timer.update();

            strength += (
                strengthTarget - strength
            ) * 0.06;

            if (material) {
                material.uniforms.uTime.value =
                    timer.getElapsed();

                material.uniforms.uStrength.value = strength;

                material.uniforms.uMouse.value.copy(mouse);

                renderer.render(scene, camera);
            }
        }

        animate();

        // Cleanup.
        return () => {
            disposed = true;

            cancelAnimationFrame(animationFrameId);

            resizeObserver?.disconnect();

            container.removeEventListener(
                "pointermove",
                handlePointerMove
            );

            container.removeEventListener(
                "pointerleave",
                handlePointerLeave
            );

            timer.dispose();

            geometry?.dispose();
            material?.dispose();
            texture?.dispose();

            renderer.dispose();

            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [image]);

    return (
        <div
            ref={containerRef}
            className={`fluid-canvas ${className}`}
        />
    );
}
