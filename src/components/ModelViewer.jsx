import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bounds, Center, OrbitControls, PointerLockControls, Environment, useGLTF } from '@react-three/drei';
import { Vector3 } from 'three';
import { roomConfig, canMove } from '../data/roomConfig';
function ImportedModel({ url, object }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    scene.traverse(node => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
  }, [scene]);

  return object ? (
    <Bounds fit clip observe margin={1.6}>
      <Center>
        <primitive object={scene} />
      </Center>
    </Bounds>
  ) : (
    <primitive object={scene} />
  );
}
function ObjectDemo(){return <group><mesh castShadow rotation={[.3,.3,0]}><torusKnotGeometry args={[.85,.23,128,24]}/><meshStandardMaterial color="#d76b49" roughness={.45} metalness={.15}/></mesh><mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.35,0]} receiveShadow><circleGeometry args={[3,64]}/><meshStandardMaterial color="#eeece7"/></mesh></group>;}
function RoomDemo(){return <group>
 <mesh rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[8,8]}/><meshStandardMaterial color="#d8c8ad"/></mesh>
 {[{p:[0,1.5,-4],s:[8,3,.15]},{p:[-4,1.5,0],s:[.15,3,8]},{p:[4,1.5,0],s:[.15,3,8]}].map((w,i)=><mesh key={i} position={w.p} receiveShadow><boxGeometry args={w.s}/><meshStandardMaterial color={i===0?'#e6e2d8':'#f0ede7'}/></mesh>)}
 <mesh position={[0,.78,-.6]} castShadow receiveShadow><boxGeometry args={[2.4,.14,1.5]}/><meshStandardMaterial color="#9e7254"/></mesh>
 {[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={`${x},${z}`} position={[x,.37,-.6+z*.55]} castShadow><boxGeometry args={[.1,.74,.1]}/><meshStandardMaterial color="#705440"/></mesh>))}
 <mesh position={[-2.7,.55,-2.7]} castShadow><boxGeometry args={[.8,1.1,.8]}/><meshStandardMaterial color="#779078"/></mesh>
 <mesh position={[-2.7,1.4,-2.7]} castShadow><sphereGeometry args={[.65,24,24]}/><meshStandardMaterial color="#4e6d51"/></mesh>
 <mesh position={[1.3,1.7,-3.88]}><boxGeometry args={[1.8,1.2,.05]}/><meshStandardMaterial color="#b0c6ce"/></mesh>
 </group>;}

function Walker({movement,locked}){
 const {camera}=useThree();const keys=useRef(new Set());const forward=useRef(new Vector3());const right=useRef(new Vector3());
 useEffect(()=>{const down=e=>{if(locked&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();keys.current.add(e.code);}};const up=e=>keys.current.delete(e.code);const clear=()=>keys.current.clear();window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);};},[locked]);
 useEffect(()=>{if(!locked)keys.current.clear();},[locked]);
 useFrame((_,delta)=>{const k=keys.current;const f=(k.has('KeyW')||k.has('ArrowUp')||movement==='forward'?1:0)-(k.has('KeyS')||k.has('ArrowDown')||movement==='back'?1:0);const s=(k.has('KeyD')||k.has('ArrowRight')||movement==='right'?1:0)-(k.has('KeyA')||k.has('ArrowLeft')||movement==='left'?1:0);if(!f&&!s)return;camera.getWorldDirection(forward.current);forward.current.y=0;forward.current.normalize();right.current.crossVectors(forward.current,camera.up).normalize();const length=Math.hypot(f,s);const speed=Math.min(delta,.05)*roomConfig.speed/length;const dx=(forward.current.x*f+right.current.x*s)*speed,dz=(forward.current.z*f+right.current.z*s)*speed;const p=camera.position;if(canMove(p.x+dx,p.z))p.x+=dx;if(canMove(p.x,p.z+dz))p.z+=dz;p.y=roomConfig.eyeHeight;});return null;
}
function CameraView({type,walk,view}){const {camera}=useThree();useEffect(()=>{if(type==='object')camera.position.set(4,3,5);else if(walk||view==='inside')camera.position.set(...roomConfig.start);else camera.position.set(0,4.4,8);camera.lookAt(0,type==='object'?0:1,-.6);camera.updateProjectionMatrix();},[camera,type,walk,view]);return null;}
function LoadingSignal({setLoading}){useEffect(()=>{setLoading(false);},[setLoading]);return null;}
export default function ModelViewer({type,modelUrl=null}){
 const [source,setSource]=useState(modelUrl||'');const [fileName,setFileName]=useState('');const [walk,setWalk]=useState(false);const [locked,setLocked]=useState(false);const [movement,setMovement]=useState('');const [revision,setRevision]=useState(0);const [view,setView]=useState('doorway');const [loading,setLoading]=useState(false);const [error,setError]=useState('');const host=useRef(null);const lockRef=useRef(null);
 useEffect(()=>()=>{if(source?.startsWith('blob:')){useGLTF.clear(source);URL.revokeObjectURL(source);}},[source]);
 useEffect(()=>{const onError=()=>setError('Mouse-look is unavailable here. You can still use Inspect mode to rotate the scene.');document.addEventListener('pointerlockerror',onError);return()=>document.removeEventListener('pointerlockerror',onError);},[]);
 const release=()=>{document.exitPointerLock?.();setLocked(false);setMovement('');};
 useEffect(()=>()=>document.exitPointerLock?.(),[]);
 const reset=()=>{release();setRevision(v=>v+1);};
 const choose=e=>{const file=e.target.files?.[0];if(!file)return;if(!file.name.toLowerCase().endsWith('.glb')){setError('Choose a single .glb file. Export glTF Binary from Blender.');return;}setLoading(true);setError('');setSource(URL.createObjectURL(file));setFileName(file.name);reset();};
 const fullscreen=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else host.current?.requestFullscreen?.().catch(()=>setError('Fullscreen is not available in this browser.'));};
 return <div className="model-viewer" ref={host}>
 <div className="viewer-toolbar"><div className="button-group">{type==='room'&&<><button aria-pressed={!walk} onClick={()=>{release();setWalk(false);}}>Inspect</button><button aria-pressed={walk} onClick={()=>{setWalk(true);reset();}}>Walk</button></>}<button onClick={reset}>Reset view</button><button onClick={fullscreen}>Fullscreen</button></div><label className="file-picker">Preview .glb<input type="file" accept=".glb" onChange={choose}/></label></div>
 <div className="canvas-wrap" role="region" aria-label={type==='room'?'Interactive 3D room':'Interactive 3D object'}>
 <Canvas key={`${revision}-${source}`} shadows={false} camera={{position:[4,3,5],fov:55,near:.05,far:500}} gl={{antialias:true}} fallback={<p>Your browser does not support WebGL. A 3D-capable browser is required.</p>}>
<color attach="background" args={['#f5f4ef']} />

<Environment
  files="./environments/forest.exr"
  environmentIntensity={1}
  background={false}
/>

<CameraView type={type} walk={walk} view={view} />
 <Suspense fallback={null}>{source?<ImportedModel url={source} object={type==='object'}/>:type==='object'?<ObjectDemo/>:<RoomDemo/>}<LoadingSignal setLoading={setLoading}/></Suspense>
 {walk?<><PointerLockControls ref={lockRef} selector="#enter-room" onLock={()=>{setLocked(true);setError('');}} onUnlock={()=>{setLocked(false);setMovement('');}}/><Walker movement={movement} locked={locked}/></>:<OrbitControls makeDefault target={type==='object'?[0,0,0]:[0,1,-.6]} minDistance={type==='object'?.5:1} maxDistance={type==='object'?30:20}/>}
 </Canvas>
 {loading&&<div className="viewer-overlay" role="status">Loading model…</div>}
 {walk&&!locked&&<div className="walk-overlay"><button id="enter-room">Click to look around</button><span>WASD or arrow keys to move · Esc to release</span></div>}
 {walk&&locked&&<span className="crosshair" aria-hidden="true">+</span>}
 </div>
 <div className="viewer-instructions"><p>{walk?'Click the scene button to enable mouse-look. Move with WASD / arrow keys. Press Esc to release the mouse.':'Drag to orbit · Scroll or pinch to zoom · Right-drag to pan'}</p>{type==='room'&&!walk&&<div className="button-group"><button onClick={()=>{setView('doorway');setRevision(v=>v+1);}}>Doorway view</button><button onClick={()=>{setView('inside');setRevision(v=>v+1);}}>Inside view</button></div>}</div>
 {walk&&<div className="mobile-movement" aria-label="Movement controls">{[['left','←'],['forward','↑'],['back','↓'],['right','→']].map(([direction,symbol])=><button key={direction} aria-label={`Move ${direction}`} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);setMovement(direction);}} onPointerUp={()=>setMovement('')} onPointerCancel={()=>setMovement('')}>{symbol}</button>)}</div>}
 {fileName&&<p className="file-status">Local preview: {fileName} <button onClick={()=>{setSource(modelUrl||'');setFileName('');setLoading(false);reset();}}>Restore demo</button></p>}
 {/* {type==='room'&&source&&<p className="demo-note">Imported room uses the starter movement bounds. Configure bounds and furniture collisions in src/data/roomConfig.js to match your Blender scene before publishing.</p>} */}
 {error&&<p role="alert" className="error-message">{error}</p>}
 </div>;
}
