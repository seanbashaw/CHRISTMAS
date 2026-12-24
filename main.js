import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {RectAreaLightHelper} from 'three/addons/helpers/RectAreaLightHelper.js';

const loader = new  THREE.TextureLoader();
const spaceTexture = loader.load('resources/milkyway.jpg');
const woodTexture = loader.load('resources/woodfloor.png');
const pizzaTexture = loader.load('resources/pizza.png');
const fireplaceTexture = loader.load('resources/boulder.jpeg');
const seanTexture = loader.load('resources/sean_photo.jpg');
const pizzaMaterial = new THREE.MeshStandardMaterial({map:pizzaTexture, side: THREE.DoubleSide});
const logMaterial = new THREE.MeshStandardMaterial({color:0x685543});
const pepperoniMaterial = new THREE.MeshStandardMaterial({color:0x880000});
const computerMaterial = new THREE.MeshStandardMaterial({color:0x234233});
var lookVar = 0.0;
const glassMaterial = new THREE.MeshPhysicalMaterial({
color:0xffffff,
transmission:1,
opacity:1,
transparent:true,
roughness: 0.05,
ior: 1.5,
thickness: .15,
reflectivity: .9,
envMapIntensity:1.2,
});
const defaultTop = document.body.getBoundingClientRect().top;
const leafMaterial = new THREE.MeshStandardMaterial({color:0x002200});
const seanMaterial = new THREE.MeshStandardMaterial({map:seanTexture, side: THREE.DoubleSide});
const woodMaterial = new THREE.MeshStandardMaterial({map:woodTexture, side: THREE.DoubleSide});
const fireplaceMaterial = new THREE.MeshStandardMaterial({map:fireplaceTexture, side: THREE.DoubleSide})
const scene = new THREE.Scene();
scene.background = spaceTexture;
const camera = new THREE.PerspectiveCamera(75,
window.innerWidth/window.innerHeight, 0.1, 1000);

const sun = new THREE.PointLight(0xFFFFFF,10000);
sun.position.set(50,50,50);
const renderer = new THREE.WebGLRenderer();
RectAreaLightUniformsLib.init();
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0,0,0);
controls.update();

woodTexture.colorSpace=THREE.SRGBColorSpace;1
function actions(){
	const t = document.body.getBoundingClientRect().top;
	cameraLogicFor(window.scrollY/1500); 
	console.log(t);
}
window.addEventListener('scroll',actions);
renderer.setSize(
window.innerWidth,
window.innerHeight
);
document.body.appendChild(renderer.domElement);
renderer.domElement.id = "threedview";
//floor
const cabinfloorGeo = new THREE.PlaneGeometry(13,10);
const plane = new THREE.Mesh(cabinfloorGeo, woodMaterial);
const points = [];
function mountainF(i){
	return (i*i*i*i*i);
}
for (let i = 0; i < 80; ++i){
	points.push(new THREE.Vector2(i,mountainF(2-i/20)));
}
const mountain = new THREE.Mesh(new THREE.LatheGeometry(points),fireplaceMaterial);
mountain.position.x+=40;
mountain.position.z+=20;
mountain.position.y-=0.01;
plane.rotation.x = Math.PI/2;
plane.position.x+=4;
//cabin walls
const shortWallGeo = new THREE.BoxGeometry(5,5,.5);
const longWallGeo = new THREE.BoxGeometry(10,5,.5); 
const backWall = new THREE.Mesh(shortWallGeo, woodMaterial);
const backWall2 = new THREE.Mesh(shortWallGeo, woodMaterial);
const leftWall = new THREE.Mesh(longWallGeo, woodMaterial);
const rightWall = new THREE.Mesh(longWallGeo,woodMaterial);
const frontCenterWall = new THREE.Mesh(new THREE.BoxGeometry(5,5,.5),woodMaterial);
const windowWallBottom = new THREE.Mesh(new THREE.BoxGeometry(5,.5,.5),woodMaterial);
const windowWallTop = new THREE.Mesh(new THREE.BoxGeometry(5,.5,.5),woodMaterial);
const sean = new THREE.Mesh(new THREE.PlaneGeometry(2,2),seanMaterial);
const wallDesk = new THREE.BoxGeometry(2,.25,1);
wallDesk.translate(7,1.5,-4);
const computerBase = new THREE.BoxGeometry(1,.1,.5);
const computerStem = new THREE.BoxGeometry(.1,.5,.1);
const computerMonitor = new THREE.BoxGeometry(1,1,.1);
const computerLight = new THREE.RectAreaLight(0xFACADE,2,1,2);
computerLight.position.set(7,2.5,-4);
computerBase.translate(7,1.65,-4);
computerStem.translate(7,1.85,-4);
computerMonitor.translate(7,2.5,-4);
const computer =new THREE.Mesh(mergeGeometries([computerBase,computerStem,computerMonitor],false),computerMaterial)
const wd = new THREE.Mesh(wallDesk,woodMaterial);
const pizzaCrust = new THREE.TorusGeometry(20,1,6,24);
const pizzaBase = new THREE.CircleGeometry(20, 24);
const glass =new THREE.BoxGeometry(5,4,.4);
const glassPane = new THREE.Mesh(glass,glassMaterial);
glassPane.position.z+=4.75;
glassPane.position.y+=2.45;
const pepperoni = new THREE.CylinderGeometry(
	3,3,1,12);
const pepperoni2 = new THREE.CylinderGeometry(3,3,1,12);
const pepperoni3 = new THREE.CylinderGeometry(3,3,1,12);
const pepperoni4 = new THREE.CylinderGeometry(3,3,1,12);
pepperoni2.translate(4,0,7);
pepperoni3.translate(11,0,4);
pepperoni4.translate(-10,0,-3);
pepperoni3.rotateX(Math.PI/2);
pepperoni.rotateX(Math.PI/2);
pepperoni2.rotateX(Math.PI/2);
pepperoni4.rotateX(Math.PI/2);
const pizza = new THREE.Mesh(mergeGeometries([pizzaBase,pizzaCrust],false),pizzaMaterial);
pizza.add(new THREE.Mesh(mergeGeometries([pepperoni,pepperoni2,pepperoni3,pepperoni4],false),pepperoniMaterial));
pizza.position.x-=20;
pizza.position.y+=10;
pizza.position.z+=20;
pizza.rotation.y=Math.PI/2;
sean.rotation.y=Math.PI/2;
sean.position.x-=2.4;
sean.position.y+=2;
sean.position.z+=3;
backWall.position.y+=2.5;
backWall.position.z-=4.75;
backWall2.position.y+=2.5;
backWall2.position.z-=4.75;
backWall2.position.x+=7.5;
frontCenterWall.position.y+=2.5;
frontCenterWall.position.z+=4.75;
frontCenterWall.position.x+=5;
windowWallBottom.position.y+=.25;
windowWallBottom.position.z+=4.75;
windowWallTop.position.y+=4.75;
windowWallTop.position.z+=4.75;
leftWall.position.y+=2.5;
leftWall.position.x-=2.75;
leftWall.position.z+=0;
leftWall.rotation.y=Math.PI/2;
rightWall.position.y+=2.5;
rightWall.position.x+=10.25;
rightWall.rotation.y=Math.PI/2;
scene.add(plane);
scene.add(sun);
scene.add(computerLight);
scene.add(wd);
scene.add(rightWall);
scene.add(leftWall);
scene.add(backWall);
scene.add(backWall2);
scene.add(frontCenterWall);
scene.add(windowWallBottom);
scene.add(windowWallTop);
scene.add(sean);
scene.add(glassPane);
scene.add(computer);
//tree
const trunk = new THREE.CylinderGeometry(
	.15,.15,3.25,12);
const tree = new THREE.Mesh(trunk,logMaterial);
tree.position.y+=1.625;
tree.position.z-=2;

const bottomLeaves = new THREE.ConeGeometry(
	2,1,16,2,true);
const middleLeaves = new THREE.ConeGeometry(
	1.5,1,16,2,true);
const topLeaves = new THREE.ConeGeometry(
	1,1,16,2,true);
bottomLeaves.translate(0,0,-2);
middleLeaves.translate(0,0,-2);
topLeaves.translate(0,0,-2);
//xmaslights
const xmaslightsRed = new THREE.BufferGeometry();
const xmaslightsBlue = new THREE.BufferGeometry();
const xmaslightsOrange = new THREE.BufferGeometry();
const camerapoints = new THREE.BufferGeometry();
const cameraVertices = new Float32Array([
	-2,1,3,
	7,2.5,-4,
	8.5,1.5,10
]);
const curve = new THREE.CatmullRomCurve3([
	new THREE.Vector3(-1,2,3),
	new THREE.Vector3(7,1.85,-2),
	new THREE.Vector3(10,2,20)
]);
const lookCurve = new THREE.CatmullRomCurve3([
	new THREE.Vector3(-2.5,2,3),
	new THREE.Vector3(7,2.5,-4),
	new THREE.Vector3(8.5,3,20)
])
const curvePoints = curve.getPoints(50);
const lookPoints = lookCurve.getPoints(50);
const curveGeo =  new THREE.BufferGeometry().setFromPoints(curvePoints);
const lookGeo = new THREE.BufferGeometry().setFromPoints(lookPoints);
const lineMaterial = new THREE.LineBasicMaterial({color:0x00ff00});
const lookMaterial = new THREE.LineBasicMaterial({color:0xff0000});
const curveObject = new THREE.Line(curveGeo,lineMaterial);
const lookObject = new THREE.Line(lookGeo,lookMaterial);
const redVertices = new Float32Array([
	1.0,.8,-1.0,
	-1,.9,-1.25,
	0,.8,-3.5,
	0,2.1,-1.3,
	1.3,1.7,-2.1,
	-0.25,3.14,-1.75
]);
const blueVertices = new Float32Array([
	0,.76,-.5,
	0.2,1.4,-2,
	0.6,1.75,-3,
	0,3,-2.5
]);
const orangeVertices = new Float32Array([
	1.5,.75,-2.25,
	0,1.3,-1.5
]);
xmaslightsRed.setAttribute('position',new THREE.BufferAttribute(redVertices,3));
xmaslightsRed.computeVertexNormals();
xmaslightsBlue.setAttribute('position',new THREE.BufferAttribute(blueVertices,3));
xmaslightsBlue.computeVertexNormals();
xmaslightsOrange.setAttribute('position',new THREE.BufferAttribute(orangeVertices,3));
xmaslightsOrange.computeVertexNormals();
camerapoints.setAttribute('position', new THREE.BufferAttribute(cameraVertices,3));
camerapoints.computeVertexNormals();

const xmasmeshred = new THREE.Points(
	xmaslightsRed,
	new THREE.PointsMaterial({color: 0xFF0000,size:.1, sizeAttenuation:true})
	);
xmasmeshred.red
const xmasmeshblue = new THREE.Points(
	xmaslightsBlue,
	new THREE.PointsMaterial({color: 0x0000FF,size:.1, sizeAttenuation:true})
	);
const xmasmeshorange = new THREE.Points(
	xmaslightsOrange,
	new THREE.PointsMaterial({color: 0XFFA500, size:.1,sizeAttenuation:true})
	);

const camerapointsmesh = new THREE.Points(
	camerapoints,
	new THREE.PointsMaterial({color:0xFFFFFF, size:0.5, sizeAttenuation:true})
	);
topLeaves.translate(0,3,0);
middleLeaves.translate(0,2,0);
bottomLeaves.translate(0,1,0);
const leaves = new THREE.Mesh(mergeGeometries([bottomLeaves,middleLeaves,topLeaves],false),leafMaterial);
//leaves.position.z-=2;
scene.add(tree);
scene.add(leaves);
scene.add(xmasmeshred);
scene.add(xmasmeshblue);
scene.add(camerapointsmesh);
scene.add(xmasmeshorange);
scene.add(pizza);
//fireplace
const fireplaceFloor = new THREE.BoxGeometry(2.5,.25,2.5);
fireplaceFloor.translate(0,0.125,0);
const fireplaceLeft = new THREE.BoxGeometry(.25,10,1.5);
fireplaceLeft.translate(-1.125,5.25,-.5);
const fireplaceRight = new THREE.BoxGeometry(.25,10,1.5);
fireplaceRight.translate(1.125,5.25,-.5);
const fireplaceBack = new THREE.BoxGeometry(2,10,.25);
fireplaceBack.translate(0,5.25,-1.125);
const fireplaceFront = new THREE.BoxGeometry(2,8,.25);
fireplaceFront.translate(0,6.25,.125);
const combinedFireplace = mergeGeometries([fireplaceFloor,fireplaceLeft, fireplaceRight,fireplaceBack,fireplaceFront],false);
const fireplace = new THREE.Mesh(combinedFireplace, fireplaceMaterial);
const log = new THREE.CylinderGeometry(
	.15, .15, 1, 12 );
log.rotateX(Math.PI/2);
log.translate(0,0.15,0);
const leanlog = new THREE.CylinderGeometry(
	.15, .15, 1, 12 );
leanlog.rotateX(Math.PI/2);
leanlog.rotateY(Math.PI/2);
leanlog.rotateZ(Math.PI/7)
leanlog.translate(-.15,.35,0);
const combinedLogs = new THREE.Mesh(mergeGeometries([log,leanlog],false),logMaterial);
fireplace.position.z-=5;
fireplace.position.x+=3.75;
scene.add(fireplace); 
scene.add(combinedLogs);
scene.add(mountain);
scene.add(curveObject);
scene.add(lookObject);
combinedLogs.position.x+=3.75;
combinedLogs.position.z-=5;
combinedLogs.position.y+=.25;
window.scrollTo(0,0);
cameraLogicFor(0);
function cameraLogicFor(point){
const cameraAt = curve.getPoint(point);
const lookAt = lookCurve.getPoint(point);
camera.position.set(cameraAt.x,cameraAt.y,cameraAt.z);
camera.lookAt(lookAt.x,lookAt.y,lookAt.z);
}

function animate(time){
	pizza.rotation.x+=0.02;
	renderer.render(scene,camera);
}
renderer.setAnimationLoop(animate);