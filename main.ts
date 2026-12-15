import './style.css';
import * as THREE from 'three';
import { WORLD_CONFIG, GRAPHICS_PROFILES, type GraphicsPreset } from './core/Config';
import { PerformanceManager } from './core/PerformanceManager';
import { TerrainGenerator } from './terrain/TerrainGenerator';
import { ChunkManager } from './terrain/ChunkManager';
import { BiomeGenerator } from './biomes/BiomeGenerator';
import { VegetationManager } from './vegetation/VegetationManager';
import { WaterSystem } from './water/WaterSystem';
import { SkySystem } from './environment/SkySystem';
import { DayNightCycle } from './environment/DayNightCycle';
import { CloudSystem } from './environment/CloudSystem';
import { WeatherSystem } from './environment/WeatherSystem';
import { WindSystem } from './environment/WindSystem';
import { PhysicsController } from './player/PhysicsController';
import { PlayerController } from './player/PlayerController';
import { CameraController } from './player/CameraController';
import { MobileControls } from './player/MobileControls';
import { MapGenerator } from './map/MapGenerator';
import { WorldMap } from './map/WorldMap';
import { AudioManager } from './audio/AudioManager';
import { HUD } from './ui/HUD';
import { MainMenu } from './ui/MainMenu';
import { Settings } from './ui/Settings';
import { LoadingScreen } from './ui/LoadingScreen';

const viewport=document.querySelector<HTMLElement>('#viewport');
const errorPanel=document.querySelector<HTMLElement>('#error-panel');
const showError=(message:string)=>{if(errorPanel){errorPanel.textContent=`PROJECT TITAN could not continue: ${message}`;errorPanel.hidden=false;}};
window.addEventListener('error',(event)=>showError(event.message||'Unexpected browser error.'));
window.addEventListener('unhandledrejection',(event)=>showError(event.reason instanceof Error?event.reason.message:String(event.reason??'Unexpected asynchronous error.')));
if(!viewport)throw new Error('Missing viewport mount.');
const loading=new LoadingScreen(document.querySelector<HTMLElement>('#world-status'));
let seed=new URLSearchParams(location.search).get('seed') || WORLD_CONFIG.seed;
let running=true,raf=0,last=performance.now(),mapTimer=0;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb8c0);scene.fog=new THREE.FogExp2(0x9bb8c0,.000035);
const camera=new THREE.PerspectiveCamera(70,1,.1,30000);camera.position.set(0,80,0);
const renderer=new THREE.WebGLRenderer({antialias:!('ontouchstart'in window),powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));viewport.appendChild(renderer.domElement);
const resize=()=>{camera.aspect=viewport.clientWidth/Math.max(1,viewport.clientHeight);camera.updateProjectionMatrix();renderer.setSize(viewport.clientWidth,viewport.clientHeight,false);};
new ResizeObserver(resize).observe(viewport);resize();
const terrain=new TerrainGenerator(seed);
const chunks=new ChunkManager(scene,seed);
const biomeGenerator=new BiomeGenerator(seed);
const sky=new SkySystem(scene);
const dayNight=new DayNightCycle(sky.sun,scene);
const clouds=new CloudSystem(scene);
const weather=new WeatherSystem(scene);
const wind=new WindSystem();
const water=new WaterSystem(scene);
const vegetation=new VegetationManager(scene,GRAPHICS_PROFILES.MEDIUM.vegetationDensity,terrain);
vegetation.rebuild(NoiseSeed(seed));
const physics=new PhysicsController(terrain);
const player=new PlayerController(camera,physics,renderer.domElement);
const cameraController=new CameraController(camera,renderer.domElement);
new MobileControls();new MainMenu();
const mapCanvas=document.querySelector<HTMLCanvasElement>('#world-map');
const worldMap=mapCanvas?new WorldMap(mapCanvas,new MapGenerator(terrain,biomeGenerator)):null;
if(mapCanvas){
  mapCanvas.addEventListener('click',(event)=>{
    const rect=mapCanvas.getBoundingClientRect();
    const nx=(event.clientX-rect.left)/rect.width;
    const nz=(event.clientY-rect.top)/rect.height;
    camera.position.x=(nx-.5)*WORLD_CONFIG.widthMeters;
    camera.position.z=(nz-.5)*WORLD_CONFIG.lengthMeters;
    camera.position.y=terrain.heightAt(camera.position.x,camera.position.z)+2;
  });
}
const hud=new HUD();const audio=new AudioManager();
renderer.domElement.addEventListener('pointerdown',()=>{void audio.enable();},{once:true});
const performanceManager=new PerformanceManager(p=>applyPreset(p),'MEDIUM');
new Settings(p=>performanceManager.setPreset(p),newSeed=>{if(newSeed!==seed)location.href=`${location.pathname}?seed=${encodeURIComponent(newSeed)}`;});
const seedElement=document.querySelector<HTMLElement>('#seed');if(seedElement)seedElement.textContent=seed;
const seedInput=document.querySelector<HTMLInputElement>('#seed-input');if(seedInput)seedInput.value=seed;
function NoiseSeed(value:string):number{let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function applyPreset(preset:GraphicsPreset):void{
  const profile=GRAPHICS_PROFILES[preset];renderer.setPixelRatio(Math.min(devicePixelRatio,profile.pixelRatioCap));
  renderer.shadowMap.enabled=preset!=='LOW';chunks.configure(profile.chunkRadius,profile.terrainResolution);
}
applyPreset('MEDIUM');
function frame(now:number):void{
  if(!running)return;raf=requestAnimationFrame(frame);
  const dt=Math.min((now-last)/1000,.05);last=now;
  if(!document.body.classList.contains('paused'))player.update(dt);
  const x=camera.position.x,z=camera.position.z;
  const boundsX=WORLD_CONFIG.widthMeters/2-1;
  const boundsZ=WORLD_CONFIG.lengthMeters/2-1;
  camera.position.x=THREE.MathUtils.clamp(x,-boundsX,boundsX);
  camera.position.z=THREE.MathUtils.clamp(z,-boundsZ,boundsZ);
  chunks.update(camera.position.x,camera.position.z);
  water.update(dt);dayNight.update(dt);clouds.update(dt);weather.update(dt,camera);wind.update(now/1000);
  vegetation.updateDistance(Math.hypot(camera.position.x,camera.position.z));
  const height=terrain.heightAt(camera.position.x,camera.position.z);
  const biome=biomeGenerator.at(camera.position.x,camera.position.z,height);
  const fps=performanceManager.update(dt);
  hud.update(camera.position.x,camera.position.z,fps,biome);
  mapTimer+=dt;if(mapTimer>5){worldMap?.update(camera.position.x,camera.position.z);mapTimer=0;}
  renderer.render(scene,camera);
}
loading.set('World online');chunks.configure(1,GRAPHICS_PROFILES.MEDIUM.terrainResolution);chunks.update(0,0);
camera.position.y=terrain.heightAt(0,0)+2;
raf=requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{if(document.hidden){running=false;cancelAnimationFrame(raf);}else{running=true;last=performance.now();raf=requestAnimationFrame(frame);}});
window.addEventListener('pagehide',()=>{running=false;cancelAnimationFrame(raf);chunks.dispose();vegetation.dispose();water.dispose();weather.dispose(scene);clouds.dispose(scene);player.dispose();cameraController.dispose();audio.dispose();renderer.dispose();},{once:true});
if('serviceWorker'in navigator&&import.meta.env.PROD){window.addEventListener('load',()=>{void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(console.warn);});}
