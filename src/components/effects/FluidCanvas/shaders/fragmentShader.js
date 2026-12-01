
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

// Grain noise
float random(vec2 st) {
    return fract(
        sin(dot(st, vec2(12.9898, 78.233)))
        * 43758.5453123
    );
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

    // Original liquid waves
    float wave1 = sin(dist * 18.0 - uTime * 2.2);
    float wave2 = sin(dist * 11.0 - uTime * 1.5);

    float wave = wave1 * 0.55 + wave2 * 0.45;

    // Original radial liquid displacement
    vec2 direction = normalize(
        delta + vec2(0.0001)
    );

    vec2 displacement = direction
        * wave
        * influence
        * 0.018;

    // Original subtle flowing movement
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

    // Sample original image
    vec4 color = texture2D(
        uTexture,
        finalUV
    );

    // Slightly stronger, soft film grain
    vec2 grainUV = floor(gl_FragCoord.xy);

    float frame = floor(uTime * 12.0);

    float noise = random(
        grainUV + vec2(frame * 0.37, frame)
    );

    // Center noise around zero
    noise = noise * 2.0 - 1.0;

    // Luminance-based grain variation
    float luminance = dot(
        color.rgb,
        vec3(0.299, 0.587, 0.114)
    );

    float grainMask = 1.0 - abs(
        luminance - 0.5
    ) * 0.5;

    // Increased from 0.008 to 0.014
    float grainStrength = 0.014;

    vec3 finalColor = color.rgb
        + vec3(
            noise * grainStrength * grainMask
        );

    // Preserve image colours
    gl_FragColor = vec4(
        clamp(finalColor, 0.0, 1.0),
        1.0
    );

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;

export default fragmentShader;
