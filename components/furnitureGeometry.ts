import {
  CylinderGeometry, Group, InstancedMesh, LatheGeometry, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, Vector2, Vector3,
} from 'three'

export function turned(profile: number[][], segments = 96) {
  return new LatheGeometry(profile.map(([r,h]) => new Vector2(r,h)), segments)
}

export function pedestal(timber: MeshStandardMaterial, dark: MeshStandardMaterial) {
  const base = new Group()
  const core = new Mesh(new CylinderGeometry(.32,.32,.665,96), dark)
  core.position.y = .365
  const foot = new Mesh(new CylinderGeometry(.305,.305,.045,96), dark)
  foot.position.y = .024
  const flute = new CylinderGeometry(.0215,.0215,.656,18)
  const uv = flute.attributes.uv
  for(let i=0; i<uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i)*.18)
  // Shared timber ribs render in one draw call.
  const ribs = new InstancedMesh(flute, timber, 52)
  for(let i=0; i<ribs.count; i++) {
    const angle = i/ribs.count * 2 * Math.PI
    ribs.setMatrixAt(i, new Matrix4().makeTranslation(Math.cos(angle)*.324, .367, Math.sin(angle)*.324))
  }
  base.add(core, foot, ribs)
  return base
}

export function chair(timber: MeshStandardMaterial, shade: MeshBasicMaterial, plane: PlaneGeometry) {
  const group = new Group()
  const linen = new MeshStandardMaterial({color:0xe7d6c2, roughness: .93})
  const seat = new Mesh(turned([[0,.42],[.21,.42],[.226,.43],[.234,.449],[.225,.468],[.20,.478],[0,.488]]), linen)
  const rail = new Mesh(turned([[0,.388],[.207,.388],[.224,.398],[.225,.42],[.22,.433],[0,.433]]),timber)
  const back = new Mesh(new LatheGeometry([
    [.24,.674],[.252,.676],[.256,.70],[.27,.795],[.267,.805],[.251,.808],
    [.246,.803],[.231,.697],[.232,.68],[.24,.674],
  ].map(([r,h]) => new Vector2(r,h)), 60, -1.24, 2.48), timber)
  const shadow = new Mesh(plane,shade)
  shadow.rotation.x = -Math.PI/2
  shadow.scale.set(.98,.91,1)
  shadow.position.y = .002
  group.add(seat, rail, back, shadow)

  const up = new Vector3(0,1,0)
  for (const x of [-1,1]) {
    for (const z of [-1,1]) {
      const start = new Vector3(x*.183,0,z*.175)
      const end = new Vector3(x*.135,.42,z*.122)
      const leg = new Mesh(new CylinderGeometry(.024,.013,start.distanceTo(end),18),timber)
      leg.position.lerpVectors(start,end,.5)
      leg.quaternion.setFromUnitVectors(up,end.clone().sub(start).normalize())
      const contact = shadow.clone()
      contact.position.set(start.x,.003,start.z)
      contact.scale.set(.15,.15,1)
      group.add(leg,contact)
    }
    const post = new Mesh(new CylinderGeometry(.017,.021,.355,20),timber)
    post.position.set(x*.174,.553,.161)
    post.rotation.x = .128
    group.add(post)
  }
  return group
}
