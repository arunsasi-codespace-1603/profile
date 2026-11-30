
const fragmentShader = `
uniform sampler2D uTexture;
uniform float uTime;
uniform float uStrength;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform vec2 uImageSize;

varying vec2 vUv;

// Image cover scaling
vec2 coverUV(vec2 uv, vec2 resolution, vec2 imageSize) {
    float canvasAspect = resolution.x / resolution.y;
    float imageAspect = imageSize.x / imageSize.y;

    if (canvasAspect > imageAspect) {
        float scale = imageAspect / canvasAspect;
        uv.y = (uv.y - 0.5) * scale + 0.5;
    } else {
        float scale = canvasAspect / imageAspect;
        uv.x = (uv.x - 0.5) * scale + 0.5;
    }

    return uv;
}

void main() {
    // Calculate image coordinates
    vec2 uv = coverUV(
        vUv,
        uResolution,
        uImageSize
    );

    // Correct cursor distance for aspect ratio
    vec2 aspect = vec2(
        uResolution.x / uResolution.y,
        1.0
    );

    vec2 position = uv * aspect;
    vec2 cursor = uMouse * aspect;

    vec2 delta = position - cursor;
    float dist = length(delta);

    // Cursor influence
    float radius = 0.38;

    float influence = 1.0 - smoothstep(
        0.0,
        radius,
        dist
    );

    influence *= uStrength;

    // Liquid waves
    float wave1 = sin(dist * 18.0 - uTime * 2.2);
    float wave2 = sin(dist * 11.0 - uTime * 1.5);

    float wave = wave1 * 0.55 + wave2 * 0.45;

    // Radial liquid displacement
    vec2 direction = normalize(
        delta + vec2(0.0001)
    );

    vec2 displacement = direction
        * wave
        * influence
        * 0.018;

    // Subtle flowing movement
    displacement += vec2(
        sin(uv.y * 10.0 + uTime * 0.8),
        cos(uv.x * 9.0 - uTime * 0.7)
    ) * influence * 0.004;

    // Apply distortion
    vec2 distortedUV = uv + displacement;

    // Prevent sampling beyond image boundaries
    vec2 finalUV = clamp(
        distortedUV,
        vec2(0.001),
        vec2(0.999)
    );

    // Sample original image without color alterations
    vec4 color = texture2D(
        uTexture,
        finalUV
    );

    // Preserve original image colors
    gl_FragColor = vec4(color.rgb, 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;

export default fragmentShader;
