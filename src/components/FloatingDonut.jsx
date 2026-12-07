import {
  Suspense,
  useEffect,
  useMemo,
} from 'react';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

function ThumbnailScene({ modelUrl, spinObjectName, hovered }) {
  const { scene } = useGLTF(modelUrl);
  const model = useMemo(() => clone(scene), [scene]);
  const spinningObject = useMemo(
    () => model.getObjectByName(spinObjectName),
    [model, spinObjectName]
  );

  const set = useThree((state) => state.set);
  const get = useThree((state) => state.get);
  const size = useThree((state) => state.size);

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

  const restY = useMemo(
    () => spinningObject?.position.y ?? 0,
    [spinningObject]
    );

    useFrame((_, delta) => {
        if (!hovered || !spinningObject) return;

        spinningObject.rotation.y += Math.min(delta, 0.05) * 0.8;
    });

  return <primitive object={model} />;
}

export default function FloatingDonut({
  modelUrl,
  spinObjectName = 'bread',
  hovered = false,
}) {
  return (
    <div className="floating-donut">
      <Canvas
        camera={{ position: [4, 3, 5], fov: 45 }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: 'none' }}
      >
        <color attach="background" args={['#EC9706']} />
        <Suspense fallback={null}>
          <Environment
            files="./environments/forest.exr"
            background={false}
          />

          <ThumbnailScene
            modelUrl={modelUrl}
            spinObjectName={spinObjectName}
            hovered={hovered}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}