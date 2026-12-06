'use client';

import { Environment, Lightformer } from '@react-three/drei';

// Procedural stand-in for drei's <Environment preset="studio">. The preset downloads an
// HDR from a third-party host at runtime, which the CSP (connect-src) blocks, and the
// failed fetch throws and takes the whole page down to the error boundary. Lightformers
// are drawn locally, so there is no network request to fail.
export function StudioEnvironment({ resolution = 256 }: { resolution?: number }) {
  return (
    <Environment background={false} resolution={resolution}>
      <Lightformer form="rect" intensity={2.5} position={[0, 5, -6]} scale={[12, 4, 1]} />
      <Lightformer form="rect" intensity={1.5} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
      <Lightformer form="rect" intensity={1.5} position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
      <Lightformer form="rect" intensity={1} position={[0, -4, 4]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
    </Environment>
  );
}
