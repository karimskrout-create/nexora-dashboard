export const runtime = "nodejs";


export async function GET(req: Request) {

  const url = new URL(req.url);

  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");


  console.log("Webhook GET reçu :", {
    mode,
    token,
    challenge,
  });


  const VERIFY_TOKEN = "nexora_token";


  // Vérification Meta normale
  if (
    mode === "subscribe" &&
    token === VERIFY_TOKEN
  ) {

    return new Response(
      challenge || "",
      {
        status: 200,
      }
    );

  }


  // Permet à Meta de tester l'URL même sans paramètres
  return new Response(
    "Webhook OK",
    {
      status: 200,
    }
  );

}



export async function POST(req: Request) {

  try {

    const body = await req.json();


    console.log(
      "Message WhatsApp reçu :",
      JSON.stringify(body, null, 2)
    );


    return Response.json({
      received: true,
    });


  } catch (error) {


    console.error(
      "Erreur webhook :",
      error
    );


    return Response.json(
      {
        error: "Webhook error",
      },
      {
        status: 500,
      }
    );

  }

}