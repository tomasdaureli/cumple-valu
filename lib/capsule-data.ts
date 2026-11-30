export type Memory = {
  id: string
  date: string
  title: string
  story: string
  image?: string
  caption?: string
  kind: "photo" | "story" | "message"
}

export type PhotoItem = {
  image: string
  caption: string
  date?: string
  /** Landscape shots use contain so they are not cropped awkwardly */
  fit?: "cover" | "contain"
  /** CSS object-position, e.g. "center top" */
  position?: string
}

export type WrappedData = {
  totalMessages: number | null
  favoriteWords: string[]
  loveCount: number | null
  daysTogether: number | null
  messagesPerDay: number | null
  lateNightMessages: number | null
  stickers: number | null
  missYouCount: number | null
  lovelyMessages: string[]
}

/** Replace these empty collections with your own real photos, moments, and exported chat insights. */
export const capsuleData: {
  greeting: string
  names: string
  photos: PhotoItem[]
  timeline: Memory[]
  memories: Memory[]
  wrapped: WrappedData
  letter: string
  closing: string
} = {
  greeting: "Tengo algo preparado para vos",
  names: "T + V",
  photos: [
    { image: "/fotos/IMG_2509.jpeg", caption: "Cabeza contra cabeza. Así de cerca nos queda bien." },
    { image: "/fotos/b7f44a11-2c41-40eb-913a-271e7571994f.JPG", caption: "Esa sonrisa en blanco y negro que se guarda sola.", fit: "contain" },
    { image: "/fotos/IMG_1138.JPG", caption: "Noche afuera, vaso en mano, y vos al lado.", fit: "contain" },
    { image: "/fotos/8cccff8f-d975-452e-9c43-20ee23c4aab2.JPG", caption: "Tu mano en mi brazo. Cena, luz baja, nosotros." },
    { image: "/fotos/IMG_3882.jpeg", caption: "Bellissima: vos eligiendo del menú y yo mirándote." },
    { image: "/fotos/IMG_1233.jpg", caption: "Esa cara de feliz a mitad de un bocado.", position: "center 18%" },
    { image: "/fotos/9b4b9ac9-1e73-4aba-83bb-770e8c830c2c.JPG", caption: "Selfie de auto de noche. Rumbo a cualquier lado, juntos.", fit: "contain" },
    { image: "/fotos/IMG_2500.jpeg", caption: "Antes de salir: espejo amarillo, look puesto, listos." },
    { image: "/fotos/6678205d-0a49-4e2a-a392-834591daf79b.JPG", caption: "Otro espejo, otra salida. El ritual de siempre." },
    { image: "/fotos/IMG_1270.jpg", caption: "Selfie de pasillo, abrazo incluido." },
    { image: "/fotos/IMG_1274.jpg", caption: "Cara de beso y yo intentando no reírme." },
    { image: "/fotos/IMG_3991.jpeg", caption: "Barbijos de crema y manos agarradas. Domesticidad nivel experto." },
    { image: "/fotos/db126f04-3ad7-4482-b252-dd872aa40f3c.JPG", caption: "Pileta de fondo, buzo de Racing, y el día nuestro." },
    { image: "/fotos/57655930-fb1e-42ef-86d9-c19f416f2196.JPG", caption: "Sol, reposera y vos al borde del agua." },
    { image: "/fotos/IMG_2474.jpeg", caption: "Post entrenamiento: ojos cerrados, mat, paz." },
    { image: "/fotos/13f6d13b-2071-402e-b26c-c07a13f68c10.JPG", caption: "la vez que me hiciste probar drogas", fit: "contain" },
  ],
  timeline: [
    {
      id: "primera-cita",
      date: "19 / 09 / 2025",
      title: "Baum de Ardora",
      story:
        "Primera cita. Vos pediste Fernet, yo Aperol. No sabíamos todavía que esa mesa iba a ser el inicio de todo esto.",
      kind: "story",
    },
  ],
  memories: [] as Memory[],
  wrapped: {
    totalMessages: 62276,
    favoriteWords: ["amorcito", "bombón", "gordi", "juntos", "dsp"],
    loveCount: 27,
    daysTogether: 437,
    messagesPerDay: 142,
    lateNightMessages: 7243,
    stickers: 2662,
    missYouCount: 119,
    lovelyMessages: [
      "feliz cumpleaños amoorr, más de un año y todavía no me aburriste ni con tus cosas de programador, ni la musiquita ni con Racing, espero que siga así por más cumpleaños, gracias por la paciencia y por ser tan bueno — Valu · 12/10/26",
      "posta que es de lo menos normal en mi vida estar así con alguien. Hablarle a mi familia de vos, priorizarte para hacer cosas con vos… intento mejorarlo día a día — Tomi · 30/5/26",
      "Hubiese estado más lindo dormir juntos con la lluvia — Tomi · 2/9/26",
      "todo con vos me encanta — Valu · 5/4/26",
      "vos seas la primera en tantas cosas de mi vida — Tomi · 14/6/26",
      "te quiero en todas tus facetas fin — Valu · 16/6/26",
      "Te amo ❤️ — Valu · 16/6/26",
      "te quiero, no sobrepienses — Valu · 4/5/26",
      "y el resto de cosas buenas no necesito recalcartelas porque por algo estoy con vos — Valu · 28/4/26",
      "La pasó muy bien con vos así que espero poder conocerte más y más cada vez — Tomi · 1/12/25",
      "Feliz año bombón 🫶🏼🫶🏼🫶🏼 — Tomi · 1/1/26",
      "feliz año mi amor 💗 — Valu · 1/1/26",
      "Cómo te quiero — Tomi · 15/5/26",
      "decime buen día mi amor cómo estás todo bien te extraño — Valu · 6/5/26",
      "ayer pasaste por mi casa y no me dijiste amor baja q te doy un beso — Valu · 9/10/26",
    ],
  } satisfies WrappedData,
  letter:
    "Espero seguir pasando más y más cumpleaños con vos. Te quiero mucho, me hacés muy feliz. Gracias por bancarme, por reírte de mis boludeces y por estar. Todo esto —las fotos, los números, esta página— es solo una forma de decirte que quiero seguir escribiendo nuestra historia.",
  closing: "Y todavía nos quedan muchísimas historias por escribir.",
}
