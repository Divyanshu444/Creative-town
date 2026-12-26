'use client'

import { useEffect, useRef, useState } from 'react'
import {
  CanvasTexture, Color, DirectionalLight, HemisphereLight, InstancedMesh, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, TextureLoader,
  WebGLRenderer, MathUtils, type BufferGeometry, type Material,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Armchair, ChevronLeft, ChevronRight, RotateCcw, Scan } from 'lucide-react'
import { chair, pedestal, turned } from './furnitureGeometry'
import Photo from './Photo'

function shadowMap() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(128,128,0,128,128,128)
  gradient.addColorStop(0, '#2d180de0')
  gradient.addColorStop(.43, '#34201680')
  gradient.addColorStop(.73, '#41241528')
  gradient.addColorStop(1, '#52352300')
  context.fillStyle = gradient
  context.fillRect(0,0,256,256)
  return new CanvasTexture(canvas)
}

function setup(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {antialias:true, alpha:true})
  if (!gl) return null
  const renderer = new WebGLRenderer({canvas, context: gl, antialias:true, alpha:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const scene = new Scene()
  const camera = new PerspectiveCamera(31, 1, .03, 40)
  const controls = new OrbitControls(camera, canvas)
  controls.target.set(0, .46, 0)
  controls.enablePan = false
  controls.enableZoom = false
  controls.minPolarAngle = .04
  controls.maxPolarAngle = Math.PI * .48
  controls.rotateSpeed = .6
  canvas.style.touchAction = 'pan-y pinch-zoom'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  controls.dampingFactor = .22
  const timber = new MeshStandardMaterial({roughness:.58})
  const darker = new MeshStandardMaterial({roughness:.7})
  const base = pedestal(timber,darker)
  const geometry = turned([[0,.69],[.90,.69],[.94,.695],[.99,.718],[1,.728],[1,.74],[.997,.746],[.989,.75],[0,.75]],144)
  const pos = geometry.attributes.position
  for(let i=0; i<pos.count; i++) {
    geometry.attributes.uv.setXY(i, .5+pos.getX(i)*.499, .5+pos.getZ(i)*.499)
  }
  const top = new Mesh(geometry,timber)
  scene.add(top,base)
  const shadow = shadowMap()
  const shade = new MeshBasicMaterial({map:shadow, transparent:true, depthWrite:false})
  const plane = new PlaneGeometry(1,1)
  const contact = new Mesh(plane, shade)
  contact.rotation.x = -Math.PI/2
  const soft = contact.clone()
  soft.position.set(.13, .001, -.05)
  scene.add(soft, contact)
  const key = new DirectionalLight(0xfff2d8, 2.9)
  key.position.set(-4,5,2)
  const rim = new DirectionalLight(0xfff4de, 2.1)
  rim.position.set(3,2,-3)
  scene.add(new HemisphereLight(0xfffaff,0xc0a28b,1.9), key, rim)
  const left = chair(timber,shade,plane)
  const right = left.clone()
  left.rotation.y = -Math.PI/2 + .1
  right.rotation.y = Math.PI/2 - .1
  scene.add(left,right)

  const colour = new Color()
  let length = 2, targetLength = 2, seating = 0, targetSeating = 0
  let last = 0, request = 0, disposed = false
  const queue = () => {
    if (!request && !disposed) request = requestAnimationFrame(render)
  }
  // Rest the renderer between gestures, resizes and material changes.
  function render(time: number) {
    request = 0
    const dt = Math.min(.04,(time-last)/1000)
    last = time
    const fraction = reduced.matches ? 1 : 1 - Math.exp(-dt*12)
    const approach = (value:number, target:number) => Math.abs(target-value) < .001 ? target : MathUtils.lerp(value,target,fraction)
    length = approach(length,targetLength)
    seating = approach(seating,targetSeating)
    if (Math.abs(timber.color.r-colour.r)<.001) timber.color.copy(colour)
    else timber.color.lerp(colour,fraction)
    darker.color.copy(timber.color).multiplyScalar(.39)
    top.scale.set(length/2,1,.515)
    base.scale.x = length/1.48
    contact.scale.set(base.scale.x*1.23,1.25,1)
    soft.scale.set(length*1.5,1.85,1)
    left.visible = right.visible = seating > 0
    left.scale.setScalar(seating)
    right.scale.setScalar(seating)
    right.position.x = length/2 + .14*seating
    left.position.x = -right.position.x
    controls.enableDamping = !reduced.matches
    // Leave room for the seat backs and controls when the long axis turns vertical.
    const overhead = Math.cos(controls.getPolarAngle())
    const endOn = Math.abs(Math.sin(controls.getAzimuthalAngle()))
    const minimum = 3.75 + seating*.65
    const span = 2.68 + .88*seating
    const distance = Math.max(
      minimum, span/(camera.aspect*.53),
      .3 + (length + .86*seating) / .53 * (1 + .28*endOn) * overhead,
    )
    camera.position.sub(controls.target).normalize().multiplyScalar(distance).add(controls.target)
    controls.update()
    renderer.render(scene,camera)
    if (length!==targetLength || seating!==targetSeating || !timber.color.equals(colour)) queue()
  }

  const grain = new TextureLoader().load('/images/timber.webp', texture => {
    if (disposed) return
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
    timber.map = texture
    timber.needsUpdate = true
    queue()
  })
  const fit = () => {
    const width = canvas.clientWidth, height = canvas.clientHeight
    if (!width || !height) return
    camera.aspect = width/height
    camera.updateProjectionMatrix()
    renderer.setSize(width,height,false)
    queue()
  }
  camera.position.set(1.42,2.14,3.5)
  controls.update()
  controls.addEventListener('change',queue)
  const observer = new ResizeObserver(fit)
  observer.observe(canvas)
  fit()
  function rotate(horizontal:number, vertical:number) {
    controls.rotateLeft(horizontal)
    controls.rotateUp(vertical)
    controls.update()
    queue()
  }
  return {
    update(wood:string, cm:number, chairs:boolean) {
      colour.set(wood)
      targetLength = cm/100
      targetSeating = Number(chairs)
      if (!last) {
        timber.color.copy(colour)
        length = targetLength
        seating = targetSeating
      }
      queue()
    },
    view(overhead:boolean) {
      const azimuth = controls.getAzimuthalAngle() - (overhead ? 0 : .385)
      rotate(Math.atan2(Math.sin(azimuth),Math.cos(azimuth)),controls.getPolarAngle() - (overhead ? .05 : 1.15))
    },
    rotate,
    dispose() {
      disposed = true
      cancelAnimationFrame(request)
      observer.disconnect()
      controls.removeEventListener('change',queue)
      controls.dispose()
      const assets = new Set<BufferGeometry | Material>()
      scene.traverse(item => {
        if (item instanceof InstancedMesh) item.dispose()
        if (item instanceof Mesh) {
          assets.add(item.geometry)
          assets.add(item.material)
        }
      })
      assets.forEach(asset => asset.dispose())
      grain.dispose()
      shadow.dispose()
      renderer.dispose()
    },
  }
}

type Options = { colour:string, length:number, seating:boolean, onSeating:()=>void }

export default function TableModel({colour, length, seating, onSeating}: Options) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const model = useRef<ReturnType<typeof setup>>(null)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    const viewer = setup(canvas.current!)
    model.current = viewer
    if (!viewer) {
      const id = requestAnimationFrame(() => setUnavailable(true))
      return () => cancelAnimationFrame(id)
    }
    return () => viewer.dispose()
  }, [])
  useEffect(() => {model.current?.update(colour,length,seating)}, [colour,length,seating])
  if(unavailable) return <div className="table-fallback photo-box"><Photo name="dining"/><p>3D preview unavailable. You can still choose finishes for your brief.</p></div>
  return <>
    <canvas ref={canvas} aria-label="3D fluted table. Drag or use arrow keys to rotate." tabIndex={0}
      onKeyDown={event => {
        const controls = {ArrowLeft: [-.22,0], ArrowRight:[.22,0], ArrowUp:[0,.12], ArrowDown:[0,-.12]}
        const movement = controls[event.key as keyof typeof controls]
        if(movement) {
          event.preventDefault()
          model.current?.rotate(movement[0],movement[1])
        }
      }}/>
    <div className="model-controls">
      <button onClick={() => model.current?.rotate(.52,0)} aria-label="Rotate left"><ChevronLeft size={19}/></button>
      <button onClick={() => model.current?.view(true)} aria-label="View from above" title="View from above"><Scan size={18}/></button>
      <button onClick={() => model.current?.view(false)} aria-label="Reset view" title="Reset view"><RotateCcw size={17}/></button>
      <button onClick={() => model.current?.rotate(-.52,0)} aria-label="Rotate right"><ChevronRight size={19}/></button>
    </div>
    <button className="add-seating" onClick={onSeating} aria-pressed={seating}>
      <Armchair size={17}/>{seating ? 'Remove chairs' : 'Add chairs'}
    </button>
  </>
}
