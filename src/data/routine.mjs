//IMGS EJERCICIOS
import curlBicep from '../assets/CurlBicep.webp'
import pressBanca from '../assets/PBanca.webp'
import sentadilla from '../assets/Sentadilla.webp'

import { stringify } from "node:querystring";

export const rutinas = 
[
    {
        title: "workout 1",
        routine: [
            {
                exercise: "Curl de Bicep",
                img: curlBicep,
                reps: 12,

            },
            {
                exercise: "Sentadilla",
                img: sentadilla,
                reps: 20,
                
            },
        ]

    },
    {
        title: "workout 2",
        routine: [
            {
                exercise: "Press de Banca",
                img: pressBanca,
                reps: 15,
            },
            {
                exercise: "Sentadilla",
                img: sentadilla,
                reps: 20,
            }
        ]

    },
    {
        title: "workout 3",
        routine: [
            {
                exercise: "Curl de Bicep",
                img: curlBicep,
                reps: 12,
            },
            {
                exercise: "Sentadilla",
                img: sentadilla,
                reps: 12,
            },
            {
                exercise: "Press de Banca",
                img: pressBanca,
                reps: 15,
            }
        ]

    }

]