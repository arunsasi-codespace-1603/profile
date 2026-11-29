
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
    // Image coordinates
    vec2 uv = coverUV(
        vUv,
        uResolution,
        uImageSize
    );

    // Aspect ratio correction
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

    vec2 distortedUV = uv + displacement;

    // Chromatic refraction
    float chroma = influence * 0.0025;

    float red = texture2D(
        uTexture,
        distortedUV + vec2(chroma, 0.0)
    ).r;

    float green = texture2D(
        uTexture,
        distortedUV
    ).g;

    float blue = texture2D(
        uTexture,
        distortedUV - vec2(chroma, 0.0)
    ).b;

    vec3 color = vec3(red, green, blue);

    // Cinematic contrast
    color = (color - 0.5) * 1.08 + 0.5;

    // Warm color grading
    color.r *= 1.04;
    color.g *= 1.01;
    color.b *= 0.96;

    // Warm highlights
    float luminance = dot(
        color,
        vec3(0.299, 0.587, 0.114)
    );

    float highlights = smoothstep(
        0.45,
        0.95,
        luminance
    );

    color.r += highlights * 0.02;
    color.g += highlights * 0.006;

    // Subtle vignette
    vec2 centeredUV = vUv - 0.5;

    float vignette = 1.0 - dot(
        centeredUV,
        centeredUV
    ) * 0.35;

    color *= vignette;

    // Final output
    gl_FragColor = vec4(color, 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
`;

export default fragmentShader;
