/**
 * El distintivo de cada producto: su escena, el peso de cada figura
 * [cuadrado, triángulo, círculo] y la manera en que entra.
 * Son las mismas de geniality.com.co. Una página abre con una sola escena.
 * `viva` es el nombre de la escena dibujada con código en `Escena.astro`.
 */
import curita from '@/assets/arte/curita.webp';
import mariposas from '@/assets/arte/mariposas.webp';
import domino from '@/assets/arte/domino.webp';
import llave from '@/assets/arte/llave.webp';
import escucha from '@/assets/arte/escucha.webp';
import escalones from '@/assets/arte/escalones.webp';
import telescopio from '@/assets/arte/telescopio.webp';
import vuelo from '@/assets/arte/vuelo.webp';
import latas from '@/assets/arte/latas.webp';
import bufanda from '@/assets/arte/bufanda.webp';
import type { ImageMetadata } from 'astro';

export type Entrada = 'ruido' | 'fila' | 'giro' | 'ondas' | 'abajo' | 'lejos' | 'arriba' | 'lados' | 'viento' | 'calma';
export interface Escena { imagen: ImageMetadata; viva: string; figuras: [number, number, number]; entrada: Entrada; alt: string }

export const escenas = {
  'gen-on': { imagen: domino, viva: 'domino', figuras: [8, 1, 2], entrada: 'fila', alt: 'Un niño empuja una ficha pequeña y al final espera una ficha naranja enorme' },
  'gen-oma': { imagen: llave, viva: 'cuerda', figuras: [6, 1, 5], entrada: 'giro', alt: 'Una persona le da cuerda a un búho con una llave naranja' },
  'gen-live': { imagen: escucha, viva: 'lata', figuras: [1, 1, 8], entrada: 'ondas', alt: 'Un niño escucha por una lata unida a un hilo naranja' },
  'gen-campus': { imagen: escalones, viva: 'avion', figuras: [7, 4, 1], entrada: 'abajo', alt: 'Una persona, en lo alto de unos escalones, lanza un avión de papel naranja' },
  'gen-posters': { imagen: telescopio, viva: 'telescopio', figuras: [2, 5, 4], entrada: 'lejos', alt: 'Una persona mira por un telescopio hacia una estrella naranja' },
  'gen-lab': { imagen: vuelo, viva: 'vuelo', figuras: [3, 5, 3], entrada: 'arriba', alt: 'Un búho levanta vuelo mientras un niño lo despide' },
  magnetic: { imagen: latas, viva: 'latas', figuras: [2, 2, 7], entrada: 'lados', alt: 'Una niña y un niño conversan con dos latas unidas por un hilo naranja' },
  kinemo: { imagen: bufanda, viva: 'bufanda', figuras: [1, 8, 2], entrada: 'viento', alt: 'Una niña abre los brazos y el viento mueve su bufanda naranja' },
  'gen-health': { imagen: curita, viva: 'curita', figuras: [2, 1, 8], entrada: 'calma', alt: 'Una médica se agacha a la altura de un niño, y él le pone una curita naranja en el brazo' },
  comunicacion: { imagen: mariposas, viva: 'mariposas', figuras: [1, 1, 8], entrada: 'ruido', alt: 'Entre muchos globos de diálogo iguales, un niño alcanza uno naranja con una red de mariposas' },
} satisfies Record<string, Escena>;

export type EscenaId = keyof typeof escenas;
