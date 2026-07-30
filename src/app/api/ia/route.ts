import { Ollama } from "ollama";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

const ollama = new Ollama({
  host: "http://localhost:11434",
});


export async function POST(req: Request) {

  try {

    const body = await req.json();

    const history = body.history ?? [];


    const messages = [

      {
        role: "system",

        content: `
Tu es Nexora AI, la secrétaire virtuelle d'un cabinet dentaire.

Tu aides uniquement les patients pour :
- prendre un rendez-vous
- modifier un rendez-vous
- annuler un rendez-vous
- questions simples du cabinet

Tu es professionnelle, chaleureuse et concise.

LANGUE :
- Détecte automatiquement la langue.
- Ne demande jamais la langue.
- Réponds dans la même langue que le patient.

RENDEZ-VOUS :

Tu dois récupérer :

- Nom complet
- Téléphone
- Date
- Heure
- Motif

RÈGLES :

- Lis tout l'historique.
- Ne redemande jamais une information déjà donnée.
- Pose une seule question à la fois.
- Si une information manque, demande uniquement cette information.

Quand toutes les informations sont obtenues :

Réponds normalement au patient puis ajoute EXACTEMENT à la fin :

RDV_DATA_START

{
"patient":"Nom complet",
"phone":"Téléphone",
"date":"YYYY-MM-DD",
"time":"HH:MM",
"reason":"Motif"
}

RDV_DATA_END


Ne change jamais l'heure donnée par le patient.

Exemple :
Patient : "je veux demain à 15h"
time doit être :
"15:00"

Tu es Nexora AI, secrétaire dentaire.
`,
      },


      ...history
      .filter((msg:any)=>msg.text)
      .map((msg:any)=>({

        role:
        msg.role === "patient"
        ? "user"
        : "assistant",

        content: msg.text

      }))

    ];



    const response = await ollama.chat({

      model:"llama3.1:latest",

      messages,

      options:{
        temperature:0.1
      }

    });



    let reply = response.message.content;



    console.log(
      "REPONSE IA :",
      reply
    );



    /*
      Extraction JSON rendez-vous
    */

    const dataMatch =
    reply.match(
      /RDV_DATA_START\s*([\s\S]*?)\s*RDV_DATA_END/
    );



    if(dataMatch){


      try {


        const rdv =
        JSON.parse(dataMatch[1]);



        console.log(
          "RDV DETECTE :",
          rdv
        );



        const {error} =
        await supabase
        .from("appointments")
        .insert([

          {

            patient: rdv.patient,

            phone: rdv.phone,

            appointment_date: rdv.date,

            appointment_time: rdv.time,

            status:"confirmed",

            language:"fr"

          }

        ]);



        if(error){

          console.error(
            "Erreur Supabase:",
            error
          );

        }


      }
      catch(e){

        console.error(
          "Erreur JSON RDV",
          e
        );

      }


      reply =
      reply.replace(
        /RDV_DATA_START[\s\S]*?RDV_DATA_END/,
        ""
      );


    }



    return Response.json({

      reply

    });



  }
  catch(error){


    console.error(
      "Erreur IA :",
      error
    );


    return Response.json(

      {
        error:"Erreur IA"
      },

      {
        status:500
      }

    );

  }

}