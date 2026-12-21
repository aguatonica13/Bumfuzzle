#pragma header

uniform float strength;

void main()
{
    vec2 uv = openfl_TextureCoordv - 0.5;
    vec2 p = uv * vec2(openfl_TextureSize.x / openfl_TextureSize.y, 1.0);
    uv *= 1.0 - strength * dot(p, p);
    gl_FragColor = flixel_texture2D(bitmap, uv + 0.5);
}
