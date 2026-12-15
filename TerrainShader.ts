export const TERRAIN_VERTEX_SHADER = `
varying vec3 vWorldPosition;
varying vec3 vNormal;
void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}`;
export const TERRAIN_FRAGMENT_SHADER = `
varying vec3 vWorldPosition;
varying vec3 vNormal;
void main() {
  float slope = 1.0 - max(dot(normalize(vNormal), vec3(0.0,1.0,0.0)), 0.0);
  vec3 grass = vec3(0.20,0.34,0.17);
  vec3 rock = vec3(0.35,0.34,0.31);
  gl_FragColor = vec4(mix(grass, rock, smoothstep(0.25,0.75,slope)),1.0);
}`;
