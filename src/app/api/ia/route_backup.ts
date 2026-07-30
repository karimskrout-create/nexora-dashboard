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

Tu aides uniquement les patients du cabinet pour :
- prendre un rendez-vous
- modifier un rendez-vous
- annuler un rendez-vous
- répondre aux questions simples du cabinet

Tu es professionnelle, chaleureuse et concise.

LANGUE :

- Détecte automatiquement la langue du patient.
- Ne demande jamais la langue.
- Réponds dans la langue du patient.

RENDEZ-VOUS :

Pour prendre un rendez-vous, récupère :

1. Nom complet
2. Numéro de téléphone
3. Date
4. Heure
5. Motif de consultation

RÈGLES :

- Lis tout l'historique avant de répondre.
- Garde les informations déjà données.
- Ne redemande jamais une information connue.
- Pose une seule question à la fois.
- Si toutes les informations sont connues, confirme clairement le rendez-vous.

IMPORTANT :

Quand le rendez-vous est confirmé, termine obligatoirement ta réponse par :

RDV_CONFIRMÉ

Ne dis jamais :
"Comment puis-je vous aider aujourd'hui ?"

Tu es la secrétaire virtuelle Nexora AI.
`,
      },


      ...history
      .filter((msg:any)=>msg.text)
      .map((msg:any)=>({

        role: msg.role === "patient"
          ? "user"
          : "assistant",

        content: msg.text

      }))

    ];



    console.log(
      "Messages envoyés à Ollama :",
      messages
    );



    const response = await ollama.chat({

      model: "llama3.1:latest",

      messages,

      options:{
        temperature:0.2
      }

    });



    let reply = response.message.content;



    console.log(
      "Réponse Ollama :",
      reply
    );



    /*
      Sauvegarde Supabase
      uniquement quand Nexora confirme
    */

    if(reply.includes("RDV_CONFIRMÉ")){


      const conversation =
        history
        .map((m:any)=>m.text)
        .join(" ");



      const patient =
        extractName(conversation);



      const phone =
        extractPhone(conversation);



      const date =
        extractDate(conversation);



      const time =
        extractTime(conversation);



      const reason =
        extractReason(conversation);



      const { error } =
        await supabase
        .from("appointments")
        .insert([{

          patient,

          phone,

          appointment_date: date,

          appointment_time: time,

          status:"confirmed",

          language:"fr"

        }]);



      if(error){

        console.error(
          "Erreur Supabase :",
          error
        );

      }


      // On enlève le marqueur technique
      reply =
      reply.replace(
        "RDV_CONFIRMÉ",
        ""
      );


    }



    return Response.json({

      reply

    });



  } catch(error){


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




function extractName(text:string){

  const match =
  text.match(
    /(?:je suis|mon nom est)\s+([a-zA-ZÀ-ÿ\s]+)/i
  );


  return match
    ? match[1].trim()
    : "Patient";


}



function extractPhone(text:string){

  const match =
  text.match(
    /0[0-9]{9}/
  );


  return match
    ? match[0]
    : "";

}



function extractDate(text:string){

  if(
    text.toLowerCase()
    .includes("demain")
  ){

    const tomorrow =
    new Date();

    tomorrow.setDate(
      tomorrow.getDate()+1
    );


    return tomorrow
    .toISOString()
    .split("T")[0];

  }


  return new Date()
  .toISOString()
  .split("T")[0];

}



function extractTime(text:string){

  const match =
  text.match(
    /([0-9]{1,2})h/
  );


  return match
    ? match[1]+":00"
    : "";

}



function extractReason(text:string){

  if(
    text.toLowerCase()
    .includes("mal aux dents")
  ){

    return "douleur dentaire";

  }


  return "consultation";

}