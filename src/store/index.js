 import { texture } from 'three/tsl';
import {create} from 'zustand';
 const useMacbookStore = create((set)=>({
    color: '#2e2c2e',
    setColor: (color)=>set({color}),

    scale: 0.08,
    setScale: (scale)=>set({scale}),

    texture: '/videos/featurs-1.mp4',
   setTexture: (texture)=>set({texture}),

    reset: ()=>({color:'#2e2c3e',scale: 0.08,texture: '/videos/featurs-1.mp4'}),
 }))

 export default useMacbookStore;