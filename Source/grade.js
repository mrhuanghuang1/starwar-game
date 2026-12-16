// One shared display-space transform for desktop, phone, and the prologue.
export const goldAmount={value:.39};
export const grade=`
// Display RGB. Fit from the user's graded film and the corresponding game frame.
// The warm branch keeps amber ground lights and copper sails distinct from the
// neutral shoulder on the blue planet. Intensity is mixed in display space.
uniform float goldAmount;
vec3 goldToe(vec3 x) {
    vec3 a = clamp(x + .055, 0., .11);
    return max(x - .055, vec3(0.)) + a*a*(1./.22);
}
vec3 darkGold(vec3 raw) {
    vec3 c = clamp(raw, 0., 1.);
    float u = .5*(c.r+c.b), d = c.b-c.r;
    float grey = u-.128 + .265*max(u-.240,0.) + .064*max(u-.62,0.) + .076*max(u-.80,0.)
              + d*(.39-1.15*u+.235*d) - .096*(c.g-u);
    float cold = min(goldToe(vec3(grey)).x, .963+.025*u);
    float y = dot(c,vec3(.22,.68,.10)), a = c.r-y, z = c.b-y;
    float w = 1.19*y-.165+.089*max(y-.47,0.);
    vec3 warm = vec3(w) + a*vec3(1.19,-.52+.71*y,-.55+.33*y)
                        + z*vec3(-.50+.88*y,.5-.85*y,.74-.49*y);
    float k = smoothstep(-.004,.064,c.r-c.b)*smoothstep(-.065,.003,c.r-c.g);
    return mix(c,mix(vec3(cold),clamp(goldToe(warm),0.,1.),k),goldAmount);
}
`;
