export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const { email, token } = await request.json();

    if (!email || !token) {
      return Response.json(
        { error: "Email et code obligatoires" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${env.SUPABASE_URL}/auth/v1/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: env.SUPABASE_ANON_KEY
        },
        body: JSON.stringify({
          email,
          token,
          type: "email"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "Code incorrect ou expiré" },
        { status: 401 }
      );
    }

    return Response.json({
      success: true,
      message: "Vérification réussie"
    });

  } catch (error) {
    return Response.json(
      { error: "Erreur de connexion" },
      { status: 500 }
    );
  }
}
