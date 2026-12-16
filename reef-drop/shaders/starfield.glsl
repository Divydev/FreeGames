// Stacklets "Starfield" theme: glowing warp-speed starfield with a faint drifting nebula.
// Shadertoy image pass. In the game, iTime is the distance travelled (it speeds up with the
// level) and WARP (0..1) stretches the stars into streaks after a row clear.
// @render time=4.0

#ifndef WARP
#define WARP 0.25          // 0 = round stars, 1 = long warp streaks
#endif
#define LAYERS 7           // depth layers of stars (cost scales with this)
#define DENSITY 4.0        // star cells per unit in the farthest layer (more = more stars)
#define NEBULA 0.55        // nebula strength, 0 turns it off

// one layer of stars; z is 0 far .. 1 near
vec3 starLayer(vec2 uv, float z, float seed) {
    float scale = mix(DENSITY * 2.0, 0.9, z);
    vec2 p = uv * scale + seed * 37.0;
    vec2 id = floor(p);
    vec3 col = vec3(0.0);
    // 3x3 neighbours so glows and streaks are not cut at cell edges
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
        vec2 cid = id + vec2(float(i), float(j));
        vec2 rnd = hash22(cid + seed * 113.0);
        float pick = hash12(cid + seed * 71.0 + 5.0);
        if (pick > 0.28) continue;                       // empty cell
        vec2 c = cid + 0.15 + 0.7 * rnd;                 // star centre in cell space
        vec2 d = p - c;
        // stretch along the direction away from the screen centre
        vec2 dir = normalize(c / scale - seed * 37.0 / scale + 1e-4);
        float along = dot(d, dir), across = dot(d, vec2(-dir.y, dir.x));
        float stretch = 1.0 + WARP * 8.0 * z * z;
        along = along < 0.0 ? along / stretch : along;   // streak trails toward the centre
        float r2 = along * along + across * across;
        float size = mix(0.008, 0.022, z) * (0.6 + 1.4 * pick);
        float core = size * size / (r2 + size * size * 0.25);
        float glow = 0.3 * exp(-sqrt(r2) / (size * 2.5));
        // fade to zero before the edge of the 3x3 search so nothing is clipped into squares
        float keep = 1.0 - smoothstep(0.75, 1.05, length(d));
        float kelvin = mix(3800.0, 12000.0, hash12(cid + seed * 19.0 + 3.0));
        float twinkle = 0.75 + 0.25 * sin(iTime * (3.0 + 6.0 * rnd.x) * 0.25 + rnd.y * 40.0);
        col += blackbody(kelvin) * (core + glow) * twinkle * keep;
    }
    float fade = smoothstep(0.0, 0.45, z) * smoothstep(0.0, 0.45, z) * (1.0 - smoothstep(0.88, 1.0, z));
    return col * fade;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
    vec2 uv = (2.0 * fragCoord - iResolution.xy) / iResolution.y;
    float t = iTime;

    // deep space base: navy at the top, near black at the bottom
    vec3 col = mix(srgbToLinear(vec3(0.004, 0.003, 0.03)), srgbToLinear(vec3(0.03, 0.02, 0.09)),
                   smoothstep(-1.2, 1.2, uv.y));

    // slow nebula clouds in purple and teal
    vec2 q = uv * 0.9 + vec2(t * 0.012, -t * 0.008);
    float n = fbm(q, 5);
    float m = fbm(q * 1.7 + n * 1.3 + 4.0, 4);
    vec3 neb = mix(srgbToLinear(vec3(0.42, 0.14, 0.62)), srgbToLinear(vec3(0.05, 0.55, 0.65)),
                   smoothstep(-0.3, 0.5, m));
    col += neb * NEBULA * 0.22 * smoothstep(-0.1, 0.8, n + 0.3 * m);

    // stars flying toward the viewer: each layer moves from far to near and wraps
    for (int l = 0; l < LAYERS; l++) {
        float fl = float(l);
        float z = fract(fl / float(LAYERS) + t * 0.06);
        float seed = fl + floor(fl / float(LAYERS) + t * 0.06) * float(LAYERS);
        col += starLayer(uv, z, seed) * 0.9;
    }

    // soft glow in the middle where the stars come from
    col += srgbToLinear(vec3(0.35, 0.3, 0.7)) * 0.05 * exp(-3.0 * dot(uv, uv));

    col = tonemapAgX(col * 1.2);
    col = linearToSrgb(col);
    col += ditherTPDF(fragCoord, int(iFrame));
    fragColor = vec4(col, 1.0);
}
