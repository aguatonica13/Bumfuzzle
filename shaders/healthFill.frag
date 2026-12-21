#pragma header

uniform float split;
uniform float slant;
uniform vec3 leftCol;
uniform vec3 rightCol;

void main()
{
    vec2 px = openfl_TextureCoordv * openfl_TextureSize;
    float a = flixel_texture2D(bitmap, openfl_TextureCoordv).a;
    float edge = 55.0 + 182.0 * split + slant * (px.y - 126.5);
    gl_FragColor = vec4((px.x < edge ? leftCol : rightCol) * a, a);
}
