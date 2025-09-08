import * as THREE from './three/three.module.js';

export function setupTexture(tex, repeatX, repeatY) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.repeat.set(repeatX, repeatY);
};