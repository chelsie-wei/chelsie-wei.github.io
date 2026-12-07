import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { Vector3 } from 'three';

function ThumbnailScene({ modelUrl, spinObjectName, paused }) {
  const { scene } = useGLTF(modelUrl);
  const model = useMemo(() => clone(scene), [scene]);
  const spinningObject = useMemo(
    () => model.getObjectByName(spinObjectName),
    [model, spinObjectName]
  );

  const initialRotation = useRef(null);
  const set = useThree((state) => state.set);
  const get = useThree((state) => state.get);
  const size = useThree((state) => state.size);

  const restPosition = useMemo(
    () => spinningObject?.position.clone() ?? null,
    [spinningObject]
  );

  const worldPosition = useMemo(() => new Vector3(), []);
  const targetPosition = useMemo(() => new Vector3(), []);
  const cameraPosition = useMemo(() => new Vector3(), []);

  // Use the first camera exported from Blender.
  const blenderCamera = useMemo(() => {
    let found = null;

    model.traverse((node) => {
      if (!found && node.isCamera) {
        found = node;
      }
    });

    return found;
  }, [model]);

  useEffect(() => {
    if (!blenderCamera || size.width === 0 || size.height === 0) {
        return;
    }

    const previousCamera = get().camera;

    model.updateMatrixWorld(true);

    const fixedCamera = blenderCamera.clone();

    blenderCamera.matrixWorld.decompose(
        fixedCamera.position,
        fixedCamera.quaternion,
        fixedCamera.scale
    );

    if (fixedCamera.isPerspectiveCamera) {
        fixedCamera.aspect = size.width / size.height;
    }

    fixedCamera.updateProjectionMatrix();
    set({ camera: fixedCamera });

    return () => {
        set({ camera: previousCamera });
    };
    }, [
    model,
    blenderCamera,
    size.width,
    size.height,
    set,
    get,
    ]);

  useFrame((state, delta) => {
    if (!spinningObject || !restPosition) return;

    // Start from Circle's original position.
    targetPosition.copy(restPosition);

    if (paused) {
      // Convert the resting position into world coordinates.
      if (spinningObject.parent) {
        spinningObject.parent.localToWorld(targetPosition);
      }

      worldPosition.copy(targetPosition);
      state.camera.getWorldPosition(cameraPosition);

      // Move slightly toward the camera.
      targetPosition.addScaledVector(
        cameraPosition.sub(worldPosition),
        0.08
      );

      // Convert back into the object's parent coordinates.
      if (spinningObject.parent) {
        spinningObject.parent.worldToLocal(targetPosition);
      }
    }

    spinningObject.position.lerp(
      targetPosition,
      1 - Math.exp(-10 * delta)
    );

    if (!paused) {
      spinningObject.rotation.y += Math.min(delta, 0.05) * 0.5;
    }
  });

  return <primitive object={model} />;
}

export default function ProjectThumbnail({
  modelUrl,
  spinObjectName = 'Circle',
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="project-thumbnail"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [4, 3, 5], fov: 45 }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: 'none' }}
      >
        <color attach="background" args={['#8f2455']} />
        <Suspense fallback={null}>
          <Environment
            files="./environments/forest.exr"
            background={false}
          />

          <ThumbnailScene
            modelUrl={modelUrl}
            spinObjectName={spinObjectName}
            paused={paused}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}