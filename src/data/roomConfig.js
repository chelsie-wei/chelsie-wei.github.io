// Coordinates are in metres. Export Blender with Z-up converted to glTF Y-up.
// These bounds match the included 8 × 8 metre room; adapt for every real room.
export const roomConfig = {
  bounds: {minX:-3.9,maxX:3.9,minZ:-3.9,maxZ:3.9},
  start: [0,1.65,2.7], eyeHeight:1.65, radius:.25, speed:2,
  obstacles: [
    {minX:-1.2,maxX:1.2,minZ:-1.35,maxZ:.15}, // table
    {minX:-3.35,maxX:-2.05,minZ:-3.35,maxZ:-2.05} // plant
  ]
};

export function canMove(x,z){
 const r=roomConfig.radius,b=roomConfig.bounds;
 return x>b.minX+r&&x<b.maxX-r&&z>b.minZ+r&&z<b.maxZ-r
   &&!roomConfig.obstacles.some(o=>x>o.minX-r&&x<o.maxX+r&&z>o.minZ-r&&z<o.maxZ+r);
}
