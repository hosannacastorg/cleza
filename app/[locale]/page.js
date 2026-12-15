import Chat from "./chat";

const text = {
  fr: {
    other: { href: "/en", label: "English" },
    path: "Le parcours du jour",
    motto: "Avoir soif de Dieu",
    chat: {
      placeholder: "Pose ta question sur la Bible ou la foi…",
      send: "Demander",
      wait: "Cleza réfléchit…",
      examples: ["Comment apprendre à prier ?", "Explique-moi Jean 3.16", "Comment parler de Jésus à un ami ?"],
      note: "Cleza peut se tromper : vérifie dans ta Bible. Version de test : n'écris ni noms ni confidences, car Google peut utiliser ces messages pour améliorer ses produits.",
      errors: {
        nokey: "La clé de l'IA n'est pas encore configurée sur Vercel.",
        quota: "La limite gratuite est atteinte. Réessaie plus tard.",
        ai: "L'IA n'a pas pu répondre. Réessaie dans un instant.",
      },
    },
  },
  en: {
    other: { href: "/fr", label: "Français" },
    path: "Today's path",
    motto: "Thirst for God",
    chat: {
      placeholder: "Ask your question about the Bible or faith…",
      send: "Ask",
      wait: "Cleza is thinking…",
      examples: ["How can I learn to pray?", "Explain John 3:16", "How do I tell a friend about Jesus?"],
      note: "Cleza can be wrong: check your Bible. Test version: do not write names or private matters, as Google may use these messages to improve its products.",
      errors: {
        nokey: "The AI key is not set up on Vercel yet.",
        quota: "The free limit has been reached. Try again later.",
        ai: "The AI could not answer. Try again in a moment.",
      },
    },
  },
};

export default async function Home({ params }) {
  const { locale } = await params;
  const t = text[locale];
  return (
    <main>
      <nav>
        <a href={`/${locale}/parcours`}>{t.path}</a>{" · "}
        <a href={t.other.href}>{t.other.label}</a>
      </nav>
      <header>
        <h1>Cleza</h1>
        <p className="motto">{t.motto}</p>
      </header>
      <Chat t={t.chat} />
    </main>
  );
}
