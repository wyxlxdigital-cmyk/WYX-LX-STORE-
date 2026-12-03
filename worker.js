
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/auth/google" && request.method === "POST") {
      try {
        const { credential } = await request.json();

        if (!credential) {
          return Response.json(
            { error: "Identifiant Google manquant" },
            { status: 400 }
          );
        }

        const googleResponse = await fetch(
          "https://oauth2.googleapis.com/tokeninfo?id_token=" +
          encodeURIComponent(credential)
        );

        if (!googleResponse.ok) {
          return Response.json(
            { error: "Connexion Google invalide" },
            { status: 401 }
          );
        }

        const user = await googleResponse.json();

        if (
          user.aud !== env.GOOGLE_CLIENT_ID ||
          user.email_verified !== "true"
        ) {
          return Response.json(
            { error: "Compte Google non vérifié" },
            { status: 401 }
          );
        }

        const admins = (env.ADMIN_EMAILS || "")
          .split(",")
          .map(email => email.trim().toLowerCase());

        if (!admins.includes(user.email.toLowerCase())) {
          return Response.json(
            { error: "Vous n'êtes pas autorisé" },
            { status: 403 }
          );
        }

        return Response.json({
          success: true,
          message: "Connexion Google vérifiée",
          email: user.email
        });

      } catch (error) {
        return Response.json(
          { error: "Erreur du serveur" },
          { status: 500 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
