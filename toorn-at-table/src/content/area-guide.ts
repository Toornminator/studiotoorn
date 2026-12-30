import type { LocalisedString } from "@/lib/types";

/**
 * The practical half of the /private-chef/[area] pages.
 *
 * `practical` is shown on every area page. The rest is the long guide on
 * the Marbella page only: the other areas link to it instead of repeating
 * it, so Google sees one strong page and not five copies.
 *
 * Everything here has to be checkable: terms come from /terms, the
 * background from the About chapter, market prices from the providers' own
 * published pages (see MARKET_PRICES_CHECKED in pricing.ts).
 */
const tr = (en: string, es: string, nl: string): LocalisedString => ({ en, es, nl });

export const guideCopy = {
  plan: tr("Plan your evening", "Planea tu cena", "Plan je avond"),
  whatsapp: tr("Ask on WhatsApp", "Pregunta por WhatsApp", "Vraag het via WhatsApp"),
  replyNote: tr("Reply within 24 hours", "Respuesta en 24 horas", "Antwoord binnen 24 uur"),
  photoAlt: tr(
    "Private chef Nick Toorn cooking for guests",
    "El chef privado Nick Toorn cocinando para los invitados",
    "Privéchef Nick Toorn kookt voor gasten",
  ),
  reviewPhotoAlt: tr(
    "Terrace table set by Nick for a private dinner in Marbella",
    "Mesa en la terraza, puesta por Nick para una cena privada en Marbella",
    "Terrastafel, gedekt door Nick voor een privédiner in Marbella",
  ),
  practicalTitle: tr("Good to know before you book", "Lo que conviene saber antes de reservar", "Goed om te weten voor je boekt"),
  priceLink: tr(
    "What a private chef costs in Marbella and on the Costa del Sol",
    "Cuánto cuesta un chef privado en Marbella y la Costa del Sol",
    "Wat een privéchef kost in Marbella en aan de Costa del Sol",
  ),
  reviewTitle: tr("A table in Marbella, in the guest's words", "Una mesa en Marbella, en palabras del invitado", "Een tafel in Marbella, in de woorden van de gast"),
  allReviews: tr("Read the reviews", "Lee las reseñas", "Lees de reviews"),
  priceTitle: tr("What does a private chef in Marbella cost?", "¿Cuánto cuesta un chef privado en Marbella?", "Wat kost een privéchef in Marbella?"),
  priceAnswer: tr(
    "Published prices for a private chef in Marbella run from about €75 to €159 per guest, depending mostly on group size. Chefs who work with a service fee publish €550 to €950 per dinner, with the groceries on top.",
    "Los precios publicados de un chef privado en Marbella van de unos 75 € a 159 € por persona, sobre todo según el tamaño del grupo. Los chefs que cobran por servicio publican entre 550 € y 950 € por cena, con la compra aparte.",
    "Gepubliceerde prijzen voor een privéchef in Marbella lopen van ongeveer € 75 tot € 159 per persoon, vooral afhankelijk van de groepsgrootte. Chefs die met een vast tarief werken noemen € 550 tot € 950 per diner, met de boodschappen erbovenop.",
  ),
  priceColumns: {
    model: tr("How it is priced", "Cómo se cobra", "Hoe het wordt berekend"),
    price: tr("Published price", "Precio publicado", "Gepubliceerde prijs"),
    note: tr("Watch for", "Fíjate en", "Let op"),
  },
  priceSource: tr(
    "Market prices, not mine. Read from the published price pages of Take a Chef and three Marbella chefs on 30 December 2026. Prices change, so check before you compare.",
    "Precios del mercado, no los míos. Tomados de las páginas de precios publicadas por Take a Chef y tres chefs de Marbella el 30 de diciembre de 2026. Los precios cambian: compruébalos antes de comparar.",
    "Marktprijzen, niet de mijne. Overgenomen van de gepubliceerde prijspagina's van Take a Chef en drie chefs in Marbella op 30 december 2026. Prijzen veranderen, dus controleer ze voor je vergelijkt.",
  ),
  priceMine: tr(
    "With me it starts at €185 per guest, and VAT and the groceries are always in that price. Where it ends up depends on how many people sit down, how many courses you want and what we put on the plate. You get one written proposal within 24 hours, and it says exactly what is in it.",
    "Conmigo empieza en 185 € por persona, y el IVA y la compra siempre están incluidos en ese precio. El total depende de cuántos os sentáis, cuántos pases queréis y qué ponemos en el plato. Recibes una propuesta por escrito en 24 horas, y dice exactamente qué incluye.",
    "Bij mij begint het bij € 185 per persoon, en btw en boodschappen zitten daar altijd bij in. Waar het uitkomt, hangt af van met hoeveel mensen je aan tafel zit, hoeveel gangen je wilt en wat we op het bord leggen. Je krijgt binnen 24 uur één voorstel op papier, en daarin staat precies wat erbij zit.",
  ),
  occasionsTitle: tr("What people book a private chef for", "Para qué se reserva un chef privado", "Waarvoor mensen een privéchef boeken"),
  menuTitle: tr("A sample menu", "Un menú de ejemplo", "Een voorbeeldmenu"),
  menuNote: tr(
    "Six courses as an example. Yours is written for your table, your diets and that morning's market.",
    "Seis pases como ejemplo. El tuyo se escribe para tu mesa, tus dietas y el mercado de esa mañana.",
    "Zes gangen als voorbeeld. Dat van jou wordt geschreven voor jouw tafel, jullie dieetwensen en de markt van die ochtend.",
  ),
  menuLink: tr("Walk through the menu", "Recorre el menú", "Loop door het menu"),
  zonesTitle: tr("Where in Marbella", "En qué zonas de Marbella", "Waar in Marbella"),
  zonesNote: tr(
    "Villas, apartments and holiday rentals. Staying just outside Marbella? See the other areas below.",
    "Villas, apartamentos y alquileres vacacionales. ¿Estás justo fuera de Marbella? Mira las otras zonas más abajo.",
    "Villa's, appartementen en vakantiehuizen. Zit je net buiten Marbella? Kijk bij de andere plaatsen hieronder.",
  ),
};

export const practical: { label: LocalisedString; value: LocalisedString }[] = [
  {
    label: tr("Included", "Incluido", "Inbegrepen"),
    value: tr(
      "Menu design, all the groceries, bought that morning, cooking in your kitchen, serving course by course and the full clean-up. Drinks and tableware are not included.",
      "Diseño del menú, toda la compra, hecha esa misma mañana, cocinar en tu cocina, servir pase a pase y la limpieza completa. Las bebidas y la vajilla no están incluidas.",
      "Menu-ontwerp, alle boodschappen, die ochtend gehaald, koken in jouw keuken, uitserveren gang voor gang en de volledige schoonmaak. Drank en servies zijn niet inbegrepen.",
    ),
  },
  {
    label: tr("The chef", "El chef", "De chef"),
    value: tr(
      "Nick Toorn. Trained at Bord'eau, the Michelin-starred restaurant of Hotel de L'Europe in Amsterdam. Private chef on the Costa del Sol since 2023.",
      "Nick Toorn. Formado en Bord'eau, el restaurante con estrella Michelin del Hotel de L'Europe en Ámsterdam. Chef privado en la Costa del Sol desde 2023.",
      "Nick Toorn. Opgeleid bij Bord'eau, het sterrenrestaurant van Hotel de L'Europe in Amsterdam. Sinds 2023 privéchef aan de Costa del Sol.",
    ),
  },
  {
    label: tr("Diets and allergies", "Dietas y alergias", "Dieet en allergie"),
    value: tr(
      "Tell me when you book and the menu is built around them. If I can't safely guarantee something, I say so.",
      "Dímelo al reservar y el menú se construye alrededor. Si no puedo garantizar algo con seguridad, te lo digo.",
      "Vertel het bij het boeken en ik bouw het menu eromheen. Kan ik iets niet veilig garanderen, dan zeg ik dat.",
    ),
  },
  {
    label: tr("Languages", "Idiomas", "Talen"),
    value: tr("English, Spanish and Dutch.", "Español, inglés y neerlandés.", "Nederlands, Engels en Spaans."),
  },
  {
    label: tr("Deposit", "Señal", "Aanbetaling"),
    value: tr(
      "30% on confirmation, the rest within seven days of the dinner. Bank transfer, or card on request.",
      "30 % al confirmar y el resto en los siete días posteriores a la cena. Transferencia, o tarjeta si lo pides.",
      "30% bij bevestiging, de rest binnen zeven dagen na het diner. Overboeking, of kaart op verzoek.",
    ),
  },
  {
    label: tr("Change of plans", "Cambio de planes", "Andere plannen"),
    value: tr(
      "Move the date once at no cost up to 14 days before, subject to the calendar.",
      "Puedes cambiar la fecha una vez sin coste hasta 14 días antes, según el calendario.",
      "Eén keer kosteloos verzetten tot 14 dagen van tevoren, als de agenda het toelaat.",
    ),
  },
  {
    label: tr("Insurance", "Seguro", "Verzekering"),
    value: tr(
      "Professional liability insurance for the cooking work.",
      "Seguro de responsabilidad civil profesional para el trabajo de cocina.",
      "Beroepsaansprakelijkheidsverzekering voor het kookwerk.",
    ),
  },
];

export const marketPrices: { model: LocalisedString; price: LocalisedString; note: LocalisedString }[] = [
  {
    model: tr("Per guest, through a marketplace", "Por persona, a través de una plataforma", "Per persoon, via een platform"),
    price: tr("€75 to €159", "75 € a 159 €", "€ 75 tot € 159"),
    note: tr(
      "Large groups pay least per head. Drinks are usually not included.",
      "Los grupos grandes pagan menos por persona. Las bebidas no suelen ir incluidas.",
      "Grote groepen betalen het minst per persoon. Drank zit er meestal niet bij.",
    ),
  },
  {
    model: tr("Per guest, set tasting menu", "Por persona, menú degustación fijo", "Per persoon, vast proefmenu"),
    price: tr("from €100 (3 courses) to €150 (5 courses)", "desde 100 € (3 pases) hasta 150 € (5 pases)", "vanaf € 100 (3 gangen) tot € 150 (5 gangen)"),
    note: tr("Quoted without 21% VAT.", "Sin el 21 % de IVA.", "Genoemd zonder 21% btw."),
  },
  {
    model: tr("Service fee per dinner", "Tarifa de servicio por cena", "Vast tarief per diner"),
    price: tr("€550 to €950", "550 € a 950 €", "€ 550 tot € 950"),
    note: tr(
      "Groceries come on top, sometimes VAT too.",
      "La compra va aparte, a veces también el IVA.",
      "Boodschappen komen erbij, soms ook btw.",
    ),
  },
];

export const occasions: { title: LocalisedString; body: LocalisedString }[] = [
  {
    title: tr("Private dinner at home", "Cena privada en casa", "Privédiner aan huis"),
    body: tr(
      "One evening, one table, one menu we agree on in advance. The classic.",
      "Una noche, una mesa, un menú que acordamos antes. El clásico.",
      "Eén avond, één tafel, één menu dat we vooraf afspreken. De klassieker.",
    ),
  },
  {
    title: tr("Birthday or anniversary", "Cumpleaños o aniversario", "Verjaardag of jubileum"),
    body: tr(
      "You sit at your own party instead of standing at the stove.",
      "Te sientas en tu propia fiesta en vez de quedarte en los fogones.",
      "Je zit op je eigen feest in plaats van achter het fornuis.",
    ),
  },
  {
    title: tr("Hen party or group of friends", "Despedida o grupo de amigos", "Vrijgezellenfeest of vriendengroep"),
    body: tr(
      "Sharing plates or a full menu at the villa. Nobody has to find a taxi for ten.",
      "Platos para compartir o un menú completo en la villa. Nadie tiene que buscar taxi para diez.",
      "Gerechten om te delen of een compleet menu in de villa. Niemand hoeft een taxi voor tien te regelen.",
    ),
  },
  {
    title: tr("Paella or open fire", "Paella o fuego abierto", "Paella of open vuur"),
    body: tr(
      "One big pan on the terrace, built in front of your guests. I did it for twelve in Manilva.",
      "Una paellera grande en la terraza, montada delante de tus invitados. Lo hice para doce en Manilva.",
      "Eén grote pan op het terras, opgebouwd waar je gasten bij staan. Ik deed het voor twaalf in Manilva.",
    ),
  },
  {
    title: tr("A chef for the villa week", "Un chef para la semana en la villa", "Een chef voor de villaweek"),
    body: tr(
      "Dinners all week, with breakfast or lunch if you like, in the rhythm of the house.",
      "Cenas toda la semana, con desayuno o comida si quieres, al ritmo de la casa.",
      "De hele week diner, met ontbijt of lunch als je wilt, in het ritme van het huis.",
    ),
  },
  {
    title: tr("Cooking workshop", "Taller de cocina", "Kookworkshop"),
    body: tr(
      "A small group, your kitchen, hands in the dough. You eat what you made.",
      "Un grupo pequeño, tu cocina, las manos en la masa. Os coméis lo que habéis hecho.",
      "Een kleine groep, jouw keuken, handen in het deeg. Je eet op wat je maakt.",
    ),
  },
];

/** Proper nouns; only the few with a real translation differ per language. */
export const marbellaZones: LocalisedString[] = [
  tr("Golden Mile", "Milla de Oro", "Golden Mile"),
  tr("Puerto Banús", "Puerto Banús", "Puerto Banús"),
  tr("Nueva Andalucía", "Nueva Andalucía", "Nueva Andalucía"),
  tr("Sierra Blanca", "Sierra Blanca", "Sierra Blanca"),
  tr("Marbella old town", "Casco antiguo de Marbella", "Oude centrum van Marbella"),
  tr("San Pedro de Alcántara", "San Pedro de Alcántara", "San Pedro de Alcántara"),
  tr("Guadalmina", "Guadalmina", "Guadalmina"),
  tr("Los Monteros", "Los Monteros", "Los Monteros"),
  tr("Elviria", "Elviria", "Elviria"),
  tr("East Marbella", "Marbella Este", "Oost-Marbella"),
  tr("La Quinta", "La Quinta", "La Quinta"),
];
