import type {WorldSave} from '../types';
import {garage,type GarageSave} from '../garage';
export const BODIES=['Sports car','Jeep','Buggy','Little truck'];
type CustomGarage=GarageSave&{bodyStyle?:number};
export function bodyStyle(save:WorldSave){const n=(garage(save) as CustomGarage).bodyStyle;return Number.isInteger(n)&&n!>=0&&n!<4?n!:1;}
export function setBodyStyle(save:WorldSave,n:number){if(Number.isInteger(n)&&n>=0&&n<4)(garage(save) as CustomGarage).bodyStyle=n;}
